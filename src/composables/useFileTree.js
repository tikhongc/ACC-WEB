/**
 * useFileTree Composable
 *
 * 管理文件树的加载、转换和状态
 * 负责：
 * 1. 调用 API 获取文件树数据
 * 2. 转换后端格式为前端所需格式
 * 3. 管理加载、错误状态
 */

import { ref, reactive, computed } from 'vue';
import { getFileTree } from '../api/fileTreeService';

/**
 * 递归转换后端树结构为前端格式
 * 后端格式：{ type, name, id, children, ... }
 * 前端格式：{ key, title, children }
 *
 * @param {Object} node - 后端树节点
 * @returns {Object} 转换后的前端树节点
 */
function transformTreeNode(node) {
  if (!node) return null;

  // 判断是否为文件夹
  const isFolder = node.type === 'folder' || node.type === 'folders';

  const transformed = {
    key: node.id,
    title: node.name,
    type: node.type,
    // 保留所有 metadata 字段
    create_user_name: node.create_user_name,
    last_modified_time: node.last_modified_time,
    last_modified_user_name: node.last_modified_user_name,
    customAttributes: node.customAttributes || [],
    // 文件特有字段
    version_number: node.version_number,
    size: node.size,
    reviewState: node.reviewState,
    customAttributeValues: node.customAttributeValues || [],
    // Forge Viewer 需要的 urn 字段
    urn: node.urn,
    // 文件夹始终可展开（即使为空），文件不可展开
    isLeaf: !isFolder
  };

  // 如果是文件夹，始终设置 children 数组
  if (isFolder) {
    if (node.children && Array.isArray(node.children)) {
      transformed.children = node.children.map(transformTreeNode).filter(Boolean);
    } else {
      // 空文件夹也设置 children 为空数组，允许展开
      transformed.children = [];
    }
  }
  // 文件不需要 children 属性

  return transformed;
}

/**
 * 处理根节点映射
 * API 返回的 root[0] (project files) 应该映射为前端的 'All Files'
 *
 * @param {Array} rootArray - API 返回的 root 数组
 * @returns {Array} 处理后的树结构
 */
function processRootNode(rootArray) {
  if (!rootArray || !Array.isArray(rootArray) || rootArray.length === 0) {
    return [];
  }

  // 获取第一个根节点（project files）
  const projectFilesNode = transformTreeNode(rootArray[0]);

  if (!projectFilesNode) {
    return [];
  }

  // 将 "project files" 重命名为 "All Files"，key 改为 'root'
  return [
    {
      key: 'root',
      title: 'All Files',
      type: projectFilesNode.type,
      isLeaf: false,  // 根节点始终可展开
      children: projectFilesNode.children || []
    }
  ];
}

/**
 * 建立文件夹查询字典 (id → folder info)
 * 用于快速查找文件夹信息和文件列表
 *
 * @param {Array} treeNodes - 树节点数组
 * @param {Object} apiData - API 原始数据
 * @returns {Object} { key: folder_info }
 */
function buildFolderMap(treeNodes, apiData) {
  const folderMap = {};

  // 添加根节点
  if (treeNodes.length > 0) {
    const rootNode = treeNodes[0];
    folderMap['root'] = {
      key: 'root',
      name: 'All Files',
      breadcrumb: ['All Files'],
      pathKeys: ['root'],
      files: [],
      customAttributes: rootNode.customAttributes || []
    };
  }

  // 递归遍历树，建立文件夹映射和文件列表
  function traverseNode(node, parentPath = ['root']) {
    if (!node) return;

    const currentPath = [...parentPath];
    if (node.key !== 'root') {
      currentPath.push(node.key);
    }

    // 初始化当前文件夹的文件列表
    if (node.key !== 'root' && !folderMap[node.key]) {
      folderMap[node.key] = {
        key: node.key,
        name: node.title,
        breadcrumb: [...parentPath, node.title],
        pathKeys: currentPath,
        files: [],
        customAttributes: node.customAttributes || []
      };
    }

    // 处理子节点（文件和文件夹）
    if (node.children && Array.isArray(node.children)) {
      const files = [];

      node.children.forEach(child => {
        if (child.type === 'folder') {
          // 添加文件夹到文件列表
          files.push({
            key: child.key,
            icon: 'icon-folder',
            name: child.title,
            isFolder: true,
            pathKeys: [...currentPath, child.key],
            breadcrumb: [...(node.key === 'root' ? ['All Files'] : parentPath.concat(node.title)), child.title],
            // 文件夹 metadata（从后端数据提取）
            version: null,  // 文件夹没有版本号
            size: '--',     // 文件夹没有大小
            owner: child.create_user_name || 'Unknown',
            lastModifier: child.last_modified_user_name || child.create_user_name || 'Unknown',
            updatedAt: formatDate(child.last_modified_time)
          });

          // 递归处理子文件夹
          traverseNode(child, currentPath);
        } else if (child.type === 'file') {
          // 添加文件到文件列表
          files.push({
            key: child.key,
            icon: 'icon-file',
            name: child.title,
            version: child.version_number || 'V1',
            size: formatFileSize(child.size || 0),
            sizeInBytes: child.size || 0,
            owner: child.create_user_name || 'Unknown',
            lastModifier: child.last_modified_user_name || child.create_user_name || 'Unknown',
            updatedAt: formatDate(child.last_modified_time),
            reviewState: child.reviewState || 'NotInReview',
            customAttributeValues: child.customAttributeValues || [],
            // 添加 urn 字段用于 Forge Viewer 预览
            urn: child.urn || null
          });
        }
      });

      // 设置文件列表
      if (node.key === 'root') {
        folderMap['root'].files = files;
      } else if (folderMap[node.key]) {
        folderMap[node.key].files = files;
      }
    }
  }

  // 从根节点开始遍历
  if (treeNodes.length > 0) {
    traverseNode(treeNodes[0]);
  }

  return folderMap;
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @returns {string} 格式化后的大小字符串
 */
function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0B';

  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));

  if (i === 0) return `${bytes}${sizes[i]}`;
  return `${(bytes / Math.pow(1024, i)).toFixed(2).replace(/\.?0+$/, '')}${sizes[i]}`;
}

/**
 * 格式化日期
 * @param {string|Date} dateStr - ISO 日期字符串或 Date 对象
 * @returns {string} 格式化后的日期
 */
function formatDate(dateStr) {
  if (!dateStr) return '';

  try {
    const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
    return date.toLocaleString('zh-CN');
  } catch (e) {
    return '';
  }
}

/**
 * useFileTree Composable
 * 管理文件树数据的加载和转换
 *
 * @param {string} projectId - 项目 ID
 * @returns {Object} { treeData, folderMap, loading, error, refreshTreeData }
 */
export function useFileTree(projectId) {
  // 状态
  const loading = ref(false);
  const error = ref(null);
  const fromCache = ref(false);

  const state = reactive({
    treeData: [],
    folderMap: {},
    apiData: null
  });

  /**
   * 加载文件树数据
   */
  async function refreshTreeData(forceRefresh = false) {
    if (!projectId) {
      error.value = 'Project ID is required';
      return;
    }

    loading.value = true;
    error.value = null;

    try {
      // 调用 API 获取文件树
      const response = await getFileTree(projectId, forceRefresh);

      if (!response.success || !response.data) {
        throw new Error('Invalid API response');
      }

      // 保存原始 API 数据
      state.apiData = response.data;
      fromCache.value = response.from_cache || false;

      // 调试：打印后端返回的原始数据
      console.log('=== 后端返回的原始数据 ===');
      console.log('Root nodes:', response.data.root);
      if (response.data.root && response.data.root[0]) {
        console.log('Root[0] (project files):', response.data.root[0]);
        if (response.data.root[0].children && response.data.root[0].children[0]) {
          console.log('First child:', response.data.root[0].children[0]);
        }
      }

      // 处理根节点映射 (project files → All Files)
      state.treeData = processRootNode(response.data.root || []);

      // 调试：打印转换后的树数据
      console.log('=== 转换后的树数据 ===');
      console.log('TreeData:', state.treeData);
      if (state.treeData[0] && state.treeData[0].children && state.treeData[0].children[0]) {
        console.log('First child after transform:', state.treeData[0].children[0]);
      }

      // 建立文件夹查询字典
      state.folderMap = buildFolderMap(state.treeData, response.data);

      // 调试：打印 folderMap 中的文件数据
      console.log('=== FolderMap 数据 ===');
      if (state.folderMap['root'] && state.folderMap['root'].files) {
        console.log('Root folder files:', state.folderMap['root'].files.slice(0, 2));
        const firstFolder = state.folderMap['root'].files[0];
        console.log('First folder (JSON):', JSON.parse(JSON.stringify(firstFolder)));
        console.log('First folder fields:', Object.keys(firstFolder));
        // 查找第一个文件
        const firstFile = state.folderMap['root'].files.find(f => !f.isFolder);
        if (firstFile) {
          console.log('First file (JSON):', JSON.parse(JSON.stringify(firstFile)));
        }
      }

      console.log('File tree loaded successfully', {
        cached: fromCache.value,
        nodes: state.treeData.length,
        folders: Object.keys(state.folderMap).length
      });
    } catch (err) {
      error.value = err.message || 'Failed to load file tree';
      console.error('Error loading file tree:', err);
      state.treeData = [];
      state.folderMap = {};
    } finally {
      loading.value = false;
    }
  }

  /**
   * 获取指定文件夹的信息
   * @param {string} folderKey - 文件夹 key
   * @returns {Object} 文件夹信息
   */
  function getFolderByKey(folderKey) {
    return state.folderMap[folderKey] || state.folderMap['root'] || {
      key: 'root',
      name: 'All Files',
      files: [],
      breadcrumb: ['All Files']
    };
  }

  /**
   * 计算已用字节数
   * @returns {number} 已用字节数
   */
  function computeUsedBytes() {
    let total = 0;

    Object.values(state.folderMap).forEach(folder => {
      (folder.files || []).forEach(file => {
        if (!file.isFolder && typeof file.sizeInBytes === 'number') {
          total += file.sizeInBytes;
        }
      });
    });

    return total;
  }

  // 初始加载数据
  refreshTreeData();

  return {
    // 数据 (使用 computed 确保响应性)
    treeData: computed(() => state.treeData),
    folderMap: computed(() => state.folderMap),

    // 状态
    loading,
    error,
    fromCache,

    // 方法
    refreshTreeData,
    getFolderByKey,
    computeUsedBytes
  };
}
