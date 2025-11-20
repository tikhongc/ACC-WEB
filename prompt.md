这是一个非常好的项目规划！您提供的F12文件是完美的“蓝图”。

这是一个完整的Prompt，它整合了您的所有需求：一个清晰的可维护架构，以及为实现100%保真度而必须遵循的、从参考文件中提取的关键指令。

-----

### 项目开发总指令：100%保真度文件浏览器

**项目目标：**
使用 Vue 3 (SFC, `<script setup>`) 和 Arco Design，从零开始构建一个文件浏览器。

**核心要求：**
**静态保真度必须达到100%**。所有视觉元素（布局、颜色、字体、间距、图标、圆角）必须与参考文件*完全一致*。动态功能（如点击、排序、分页）只需实现相似的逻辑即可。

**参考资料（必须严格遵守）：**

1.  **视觉基准 (`image_935bc7.jpg`)**: 最终的静态成品必须与此截图一模一样。
2.  **DOM结构蓝图 (`html_reference.MD`)**: 这是我们必须在浏览器中**复现**的HTML结构。
3.  **样式与主题蓝图 (`css_reference.md`, `css_reference2.md`)**: 这是我们必须应用的CSS，尤其是其中包含的**CSS变量**。
4.  **图标资源 (`svg-sprite.svg`)**: 这是用于文件类型图标的雪碧图。(没有就暂时用别的代替)

-----

### 第一部分：项目架构（可维护性拆分）

您必须遵循以下文件和组件结构来组织项目，以确保可读性和维护性。

```
src/
├── assets/
│   ├── icons/
│   │   └── svg-sprite.svg      # (您已有的) 自定义SVG图标定义文件
│   └── styles/
│       ├── variables.css       # 职责：存放从 css_reference.md 提取的*所有*CSS变量
│       ├── layout.css          # 职责：存放 .container, .home-menu, .right-side 等布局CSS
│       └── main.css            # 职责：全局基础样式 (如 html, body)
│
├── components/
│   ├── common/
│   │   └── SvgIcon.vue         # 职责：渲染 <use> 标签来调用 svg-sprite.svg 中的图标
│   │
│   └── features/
│       ├── sider/
│       │   ├── FileSider.vue   # 职责：左侧边栏主组件，集成FileTree和SiderFooter
│       │   ├── FileTree.vue    # 职责：管理 <a-tree> 组件和文件树数据
│       │   └── SiderFooter.vue # 职责：管理底部的“回收站”按钮和 <a-progress> 容量
│       │
│       └── content/
│           ├── FileContent.vue   # 职责：右侧内容区主组件，集成所有子组件
│           ├── FileBreadcrumb.vue # 职责：管理顶部的 <a-breadcrumb> 导航
│           ├── FileActions.vue    # 职责：管理“上传/新建”按钮和 <a-input-search>
│           ├── FileTable.vue      # 职责：管理 <a-table> 和 <a-pagination>
│           └── FileContextMenu.vue # 职责：管理“操作”列的 <a-dropdown> 下拉菜单
│
├── App.vue                       # 职责：渲染主布局(.container)，并装载 FileSider 和 FileContent
└── main.js                       # 职责：初始化Vue，并*全局导入*所有 /assets/styles/ 中的CSS
```

-----

### 第二部分：关键实现指令（100%保真度）

您必须在开发中遵循以下所有指令：

**1. 全局样式与主题 (Foundation)**

  * **指令：** 在 `main.js` 中，必须按顺序全局导入：
    1.  `assets/styles/variables.css`
    2.  `assets/styles/layout.css`
    3.  `assets/styles/main.css`
  * **来源 (`css_reference.md`)**: 您必须从 `css_reference.md` 的 `body` 规则中，提取**所有**的CSS变量（`--color-white`, `--color-black`, `--color-border`, `--color-bg-1`, `--red-1`...`--primary-6` 等）并全部粘贴到 `variables.css`。
  * **来源 (`html_reference.MD`)**: 您必须从F12 CSS参考中提取 `.container`, `.home-menu`, `.full-container`, `.right-side`, `.content-container`, `.action-panel`, `.table-panel` 等布局样式，并粘贴到 `layout.css`。
  * **结果：** 这是实现100%颜色和布局保真度的**最关键一步**。

**2. 核心布局 (`App.vue`)**

  * **指令：** **禁止使用** `<a-layout>` 组件。
  * **来源 (`html_reference.MD`)**: `App.vue` 的模板必须严格遵循HTML结构：
    ```html
    <template>
      <div id="app">
        <div class="container">
          <FileSider />
          <FileContent />
        </div>
      </div>
    </template>
    ```

**3. 图标系统 (Mixed Mode)**

  * **指令 (UI 图标)**: 对于所有界面按钮和UI元素上的图标，**必须**使用 Arco Design 的内置图标组件。
  * **来源 (`html_reference.MD`)**:
      * `arco-icon-home` -\> 使用 `<icon-home />`
      * `arco-icon-upload` -\> 使用 `<icon-upload />`
      * `arco-icon-plus` -\> 使用 `<icon-plus />`
      * `arco-icon-refresh` -\> 使用 `<icon-refresh />`
      * `arco-icon-delete` -\> 使用 `<icon-delete />`
      * `arco-icon-menu-fold` -\> 使用 `<icon-menu-fold />`
      * `arco-icon-lock` -\> 使用 `<icon-lock />`
      * `arco-icon-more` -\> 使用 `<icon-more />`
      * ...等等。
  * **指令 (文件图标)**: 对于表格中的文件类型图标，**必须**使用 `<use>` 标签的SVG Sprite技术。
  * **来源 (`html_reference.MD`)**:
      * 您必须创建 `components/common/SvgIcon.vue` 组件。
      * 在 `FileTable.vue` 中，您将使用 `<SvgIcon name="icon-folder" />` 来复现 `<use xlink:href="#icon-folder"></use>`。

**4. 右侧内容区 (`FileContent.vue` 及其子组件)**

  * **`FileBreadcrumb.vue`**:
      * **指令：** 使用 `<a-breadcrumb>`。
      * **来源 (`html_reference.MD`)**: 必须包含一个带 `<icon-home />` 和 `<icon-down />` 的可点击项。
  * **`FileActions.vue`**:
      * **指令：** 使用 `<a-button>` 和 `<a-input-search>`。
      * **来源 (`html_reference.MD`)**: “上传”和“新建”按钮必须是 `shape="round"`。搜索框 (`<a-input-search>`) 必须是 `size="large"`，并且通过CSS/Style设置为 `border-radius: 40px`。
      * **来源 (`html_reference.MD`)**: 搜索框必须使用 `suffix` 插槽来显示 `0/50`。
  * **`FileTable.vue`**:
      * **指令：** 使用 `<a-table>` 和 `<a-pagination>`。
      * **来源 (`css_reference2.md`)**: 必须传递 `bordered` 和 `hoverable` 属性。
      * **来源 (`html_reference.MD`)**: 列（Columns）定义必须与截图一致（名称、版本、大小、创建人、更新时间、操作）。“名称”、“大小”、“更新时间”列必须启用排序 (`sortable`)。
      * **插槽 (Slots)**:
        1.  **"name" 插槽**: 必须自定义渲染，显示 `<SvgIcon name="icon-folder" />` 和文件名，以及（如果数据需要）`<icon-lock />`。
        2.  **"operations" 插槽**: 必须自定义渲染，显示一个 `shape="circle"` 的 `<a-button>`，内部包含 `<icon-more />`。这个按钮将用于触发 `FileContextMenu.vue`。
      * **分页 (`<a-pagination>`)**: 必须配置分页器，使其显示 `show-total` (格式化为 "共  条")、`show-page-size` (固定为 "20 条/页") 和 `show-jumper` (显示 "前往")。

**5. 100%静态状态复现 (`FileContextMenu.vue`)**

  * **指令：** 这是复现截图的**关键技巧**。
  * **实现：** 在 `FileTable.vue` 的操作列插槽中，您使用的 `<a-dropdown>`（或 `<a-trigger>`）组件，必须将其 `popup-visible` (或 `v-model:popup-visible`) 的默认状态**硬编码为 `true`**（仅针对截图中的那一行，或模拟最后一行），以确保页面在*静态加载完成时*就与截图一模一样。


  补充您在F12中看到的 class="arco-..." 样式，正是 <a-xxx> Vue组件在浏览器中渲染出来的最终HTML。

除了您已经发现的 Table (表格) 和 Icon (图标)，以下是您提供的参考文件中明确使用了的 Arco Design 组件：

1. 布局与基础组件
<a-spin> (加载中)

F12 证据: <div class="arco-spin" ...>

位置: 在 html_reference.MD 中，它作为整个应用的顶层包裹元素，也用在了左侧菜单中。

<a-scrollbar> (滚动条)

F12 证据: <div class="arco-scrollbar" ...>

位置: 用于左侧的文件树和右侧的表格内容区，提供了定制的滚动条样式。

<a-space> (间距)

F12 证据: <div class="arco-space arco-space-vertical" ...>

位置: 广泛用于所有需要标准间距的地方，例如顶部操作栏的按钮之间、左下角“回收站”和进度条之间。

<a-button> (按钮)

F12 证据: <button class="arco-btn arco-btn-primary" ...>

位置: 页面上的所有按钮，包括“上传”、“新建文件夹”、“回收站”、“刷新”以及表格“操作”列的 ... 按钮。

2. 导航组件
<a-tree> (树形控件)

F12 证据: <div class="arco-tree arco-tree-show-line" ...>

位置: 构成整个左侧的文件目录树，包括它的展开/折叠、选中状态和连接线。

<a-breadcrumb> (面包屑)

F12 证据: <div role="list" class="arco-breadcrumb" ...>

位置: 右侧内容区顶部的 "全部文件" 路径导航。

3. 数据录入组件
<a-input-search> (搜索框)

F12 证据: <span class="arco-input-wrapper arco-input-search" ...>

位置: 右上角的“搜索文件”输入框。

<a-checkbox> (多选框)

F12 证据: <label class="arco-checkbox" ...>

位置: 由 <a-table> 自动生成，用于表格的行选择功能（包括表头的“全选”）。

4. 数据展示组件
<a-progress> (进度条)

F12 证据: <div class="arco-progress arco-progress-type-line" ...>

位置: 左下角的 "49.55G / 100.00G" 容量显示条。

5. 反馈组件
<a-dropdown> (下拉菜单)

F12 证据: 虽然在 html_reference.MD 中不可见（因为它只在点击时出现），但在 image_935bc7.jpg 截图中清晰可见（“重命名”、“复制”等）。

位置: 表格“操作”列 ... 按钮点击后弹出的菜单。

6. 复杂组合：分页器

html_reference.MD 的末尾显示，<a-pagination> 组件本身就是由多个子组件构成的：

<a-pagination> (分页): 整个底部分页栏。

<a-select> (选择器): 用于 "20 条/页" 的下拉选择。

<a-input-number> (数字输入框): 用于 "前往" ... "页" 的跳转输入。

总结：

这个文件浏览器几乎100%是由 Arco Design 组件库搭建而成的。您F12里的代码就是这些 Vue 组件渲染后的样子。这正是使用组件库开发的标准方式。

应该直接使用arco design 这些框架去使用构建网站。