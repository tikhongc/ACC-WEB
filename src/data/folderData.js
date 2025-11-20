/**
 * Folder Data Constants and Helpers
 *
 * 注意：实际的文件树数据现在从后端 API 获取，使用 useFileTree() composable 管理
 * 此文件仅保留常量和辅助函数
 */

export const rootKey = 'root';
export const capacityBytes = 100 * 1024 * 1024 * 1024; // 100 GB

/**
 * 初始空树 (在 API 数据加载前使用)
 */
export const getInitialFolderTree = () => ({
  [rootKey]: {
    key: rootKey,
    name: 'All Files',
    breadcrumb: ['All Files'],
    pathKeys: [rootKey],
    files: []
  }
});

/**
 * 初始空树节点 (在 API 数据加载前使用)
 */
export const getInitialTreeNodes = () => [
  {
    key: rootKey,
    title: 'All Files',
    children: []
  }
];

/**
 * 从文件夹映射中获取指定文件夹
 * @param {string} key - 文件夹 key
 * @param {Object} folderMap - 文件夹映射 (来自 useFileTree)
 * @returns {Object} 文件夹信息
 */
export const getFolderByKey = (key, folderMap) => {
  if (!folderMap) {
    return getInitialFolderTree()[rootKey];
  }
  return folderMap[key] || folderMap[rootKey] || getInitialFolderTree()[rootKey];
};

/**
 * 计算已用字节数
 * @param {Object} folderMap - 文件夹映射 (来自 useFileTree)
 * @returns {number} 已用字节数
 */
export const computeUsedBytes = (folderMap) => {
  if (!folderMap) return 0;

  let total = 0;
  Object.values(folderMap).forEach((folder) => {
    (folder.files || []).forEach((file) => {
      if (!file.isFolder && typeof file.sizeInBytes === 'number') {
        total += file.sizeInBytes;
      }
    });
  });
  return total;
};
