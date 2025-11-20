# FileTable Forge Viewer 集成说明

## 功能概述

FileTable 组件现已集成 Forge Viewer 预览功能。当用户点击文件行时，系统会：

1. 从文件记录中提取 URN
2. 调用后端 API `/api/forge-viewer/url` 生成预览链接
3. 在新标签页中打开 Forge Viewer 预览

## 实现的功能

### ✅ 1. 创建了 Forge Viewer API 服务

**文件**: `src/api/forgeViewerService.js`

提供以下功能：
- `generateViewerUrl(urn, options)` - 生成单个 Viewer URL
- `generateBatchViewerUrls(urns, options)` - 批量生成 Viewer URLs
- `forgeViewerHealthCheck()` - 健康检查

### ✅ 2. 更新了 FileTable 组件

**文件**: `src/components/features/content/FileTable.vue`

**新增功能**：
- `handleRowClick(record)` - 处理文件行点击事件
  - 自动提取文件的 URN
  - 调用后端 API 生成预览链接
  - 在新标签页打开 Forge Viewer
  - 显示加载和成功/错误提示

**安全检查**：
- ✅ 检查文件是否有 URN
- ✅ 跳过文件夹的点击
- ✅ 错误处理和用户提示

## 使用方式

### 前提条件

1. 后端服务器已启动（默认 `http://localhost:8080`）
2. 后端 Forge Viewer API 已注册
3. 用户已通过 OAuth 认证（或提供自定义 token）

### 用户操作流程

1. 用户在文件列表中看到文件
2. 点击任意文件行
3. 系统自动：
   - 显示"正在生成预览链接..."加载提示
   - 调用后端 API 生成 Viewer URL
   - 在新标签页打开预览
   - 显示成功提示"预览链接已打开"

### 示例：文件数据结构

```javascript
// 文件记录需要包含 urn 字段
{
  key: "file-1",
  name: "Sample Model.rvt",
  urn: "urn:adsk.wipprod:fs.file:vf.xtRUGmshTdqzqB98t1w9eA?version=1",
  version: "1",
  size: "25.3 MB",
  owner: "John Doe",
  updatedAt: "2025-11-20",
  type: "file",  // 不是 "folder"
  icon: "rvt"
}
```

## 代码实现细节

### handleRowClick 函数

```javascript
const handleRowClick = async (record) => {
  // 1. 触发原有事件（保持向后兼容）
  emit('row-click', record);

  // 2. 提取 URN（支持多种命名方式）
  const urn = record?.urn || record?.URN;

  // 3. 验证
  if (!urn) {
    Message.warning('此文件无法预览（缺少 URN）');
    return;
  }

  // 4. 跳过文件夹
  if (record?.type === 'folder' || record?.isFolder) {
    return;
  }

  try {
    // 5. 显示加载提示
    const loadingMessage = Message.loading({
      content: '正在生成预览链接...',
      duration: 0
    });

    // 6. 调用后端 API
    const response = await generateViewerUrl(urn, {
      useCurrentToken: true
    });

    // 7. 关闭加载提示
    loadingMessage.close();

    // 8. 打开新标签页
    if (response.success && response.data?.viewer_url) {
      window.open(response.data.viewer_url, '_blank', 'noopener,noreferrer');
      Message.success('预览链接已打开');
    }
  } catch (error) {
    Message.error(`无法打开预览: ${error.message || '未知错误'}`);
  }
};
```

## API 调用示例

### 请求

```javascript
POST http://localhost:8080/api/forge-viewer/url
Content-Type: application/json

{
  "urn": "urn:adsk.wipprod:fs.file:vf.xtRUGmshTdqzqB98t1w9eA?version=1",
  "use_current_token": true
}
```

### 响应

```json
{
  "success": true,
  "data": {
    "viewer_url": "https://example.jarvisbim.com.cn/help/online-forge-viewer?urn=dXJuOmFkc2...&token=eyJhbGci...",
    "urn": "urn:adsk.wipprod:fs.file:vf.xtRUGmshTdqzqB98t1w9eA?version=1",
    "urn_encoded": "dXJuOmFkc2...==",
    "token_used": "eyJhbGciOiJSUzI1NiI...",
    "generated_at": "2025-11-20T10:00:00.000Z"
  }
}
```

## 用户体验特性

### 加载状态
- ⏳ 显示"正在生成预览链接..."加载提示
- ✅ API 成功后显示"预览链接已打开"
- ❌ 失败时显示具体错误信息

### 错误处理
- 文件缺少 URN - 显示警告"此文件无法预览（缺少 URN）"
- API 调用失败 - 显示错误提示并记录详细日志
- 网络错误 - 友好的错误提示

### 智能判断
- 自动跳过文件夹点击
- 支持多种 URN 字段名称（`urn`, `URN`）
- 保持原有 `row-click` 事件触发

## 配置选项

### 使用系统 Token（默认）

```javascript
await generateViewerUrl(urn, {
  useCurrentToken: true  // 使用后端 utils.py 的 get_access_token()
});
```

### 使用自定义 Token

```javascript
await generateViewerUrl(urn, {
  useCurrentToken: false,
  token: 'YOUR_CUSTOM_TOKEN_HERE'
});
```

## 测试

### 手动测试步骤

1. **启动后端服务**
   ```bash
   cd ACC-SYNC/ACC-SYNC
   python app2.py
   ```

2. **启动前端服务**
   ```bash
   cd ACC-WEB
   npm run dev
   ```

3. **测试文件点击**
   - 导航到文件列表页面
   - 点击任意带有 URN 的文件
   - 验证新标签页是否打开 Forge Viewer
   - 检查控制台日志

### 调试日志

控制台会输出详细日志：

```javascript
// 成功时
console.log('Viewer URL generated successfully:', {
  urn: "urn:adsk.wipprod:fs.file:vf.xxx",
  viewerUrl: "https://example.jarvisbim.com.cn/...",
  fileName: "Sample.rvt"
});

// 缺少 URN 时
console.warn('File does not have URN, cannot open viewer:', record);

// 文件夹时
console.log('Clicked on folder, skipping viewer:', record);

// 错误时
console.error('Failed to open Forge Viewer:', error);
```

## 兼容性说明

### 保持向后兼容
- ✅ 原有的 `@row-click` 事件仍然触发
- ✅ 其他组件监听此事件不受影响
- ✅ 文件夹点击不会触发预览

### 浏览器要求
- 支持 `async/await`
- 支持 `window.open()` 新标签页
- 支持 `fetch` API

## 故障排除

### 问题 1: 点击文件无反应

**可能原因**：
- 文件记录缺少 `urn` 字段
- 后端服务未启动
- OAuth token 已过期

**解决方法**：
- 检查文件数据结构
- 确认后端服务运行在 `http://localhost:8080`
- 重新登录获取新 token

### 问题 2: "无法打开预览"错误

**可能原因**：
- 后端 API 返回错误
- 网络连接问题
- CORS 配置问题

**解决方法**：
- 查看浏览器控制台网络请求
- 检查后端日志
- 验证 CORS 配置

### 问题 3: 新标签页被阻止

**可能原因**：
- 浏览器阻止弹出窗口

**解决方法**：
- 允许网站弹出窗口
- 使用 `window.open()` 的 `noopener,noreferrer` 参数

## 未来改进建议

1. **批量预览** - 支持选中多个文件后批量打开预览
2. **预览模式** - 添加内嵌预览选项（不打开新标签页）
3. **缓存机制** - 缓存生成的 Viewer URL，避免重复请求
4. **文件类型过滤** - 只为支持的文件类型启用预览
5. **快捷键支持** - 添加键盘快捷键（如 Space 键）打开预览

## 相关文件

- **前端 API 服务**: [src/api/forgeViewerService.js](src/api/forgeViewerService.js)
- **Vue 组件**: [src/components/features/content/FileTable.vue](src/components/features/content/FileTable.vue)
- **后端 API**: [api_modules/file_CDE_function/forge_viewer_api.py](../../../ACC-SYNC/ACC-SYNC/api_modules/file_CDE_function/forge_viewer_api.py)
- **后端文档**: [api_modules/file_CDE_function/FORGE_VIEWER_API_README.md](../../../ACC-SYNC/ACC-SYNC/api_modules/file_CDE_function/FORGE_VIEWER_API_README.md)

## 更新日志

### v1.0.0 (2025-11-20)
- ✅ 初始实现
- ✅ 创建 forgeViewerService.js API 服务
- ✅ 更新 FileTable.vue 组件
- ✅ 添加错误处理和用户提示
- ✅ 支持文件夹跳过和 URN 验证
