<template>
  <div id="app">
    <!-- 加载错误提示 -->
    <a-alert
      v-if="error && !loading"
      type="error"
      closable
      style="margin: 16px;"
    >
      <template #title>Failed to load file tree</template>
      <template #content>{{ error }}</template>
    </a-alert>

    <!-- 加载中显示 Loading 动画 -->
    <a-spin v-if="loading" style="display: flex; justify-content: center; align-items: center; height: 100vh;">
      <template #content>
        <div style="text-align: center;">
          <div style="font-size: 16px; margin-top: 16px;">Loading file tree...</div>
        </div>
      </template>
    </a-spin>

    <!-- 加载完成显示内容 -->
    <div v-else class="container">
      <FileSider
        :tree-data="treeData"
        :default-key="rootKey"
        :used-bytes="usedBytes"
        :capacity-bytes="capacityBytes"
        @folder-select="handleFolderSelect"
        @folder-expand="handleFolderExpand"
      />
      <FileContent
        :selected-folder="currentFolder"
        :project-id="PROJECT_ID"
        @navigate-folder="handleNavigateFolder"
        @sync="handleSync"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Message } from '@arco-design/web-vue';
import FileSider from './components/features/sider/FileSider.vue';
import FileContent from './components/features/content/FileContent.vue';
import { rootKey, capacityBytes, getFolderByKey, computeUsedBytes, getInitialFolderTree } from './data/folderData';
import { useFileTree } from './composables/useFileTree';
import { invalidateFileTreeCache } from './api/fileTreeService';

// 项目 ID (暂时使用 hardcode，后续可以从路由参数或全局状态获取)
const PROJECT_ID = 'b.1eea4119-3553-4167-b93d-3a3d5d07d33d';

// 使用 useFileTree composable 加载树数据
const fileTree = useFileTree(PROJECT_ID);
const treeData = fileTree.treeData;
const folderMap = fileTree.folderMap;
const { loading, error, fromCache } = fileTree;

// 初始文件夹数据
const initialFolderData = getInitialFolderTree();
const currentFolder = ref(initialFolderData[rootKey]);

// 已用字节数 (动态计算)
const usedBytes = computed(() => {
  const treeDataArray = Array.isArray(treeData.value) ? treeData.value : treeData;
  const folderMapObj = folderMap.value || folderMap;
  return computeUsedBytes(treeDataArray && treeDataArray.length > 0 ? folderMapObj : null);
});

/**
 * 切换到指定文件夹
 * @param {string} key - 文件夹 key
 */
const switchFolder = (key) => {
  // 确保有有效的 folderMap
  const folderMapObj = folderMap.value || folderMap;
  if (!folderMapObj || Object.keys(folderMapObj).length === 0) {
    currentFolder.value = initialFolderData[rootKey];
    return;
  }

  const folder = getFolderByKey(key, folderMapObj);
  currentFolder.value = folder || initialFolderData[rootKey];
  console.log('Switched to folder:', key, 'Files count:', folder?.files?.length || 0);
};

/**
 * 文件夹展开事件
 */
const handleFolderExpand = (payload) => {
  console.log('Folder expand change', payload);
};

/**
 * 文件树选择事件
 */
const handleFolderSelect = (keys) => {
  const key = Array.isArray(keys) ? keys[0] : keys;
  switchFolder(key || rootKey);
};

/**
 * 文件内容区域导航事件
 */
const handleNavigateFolder = (record) => {
  const targetKey = record?.key || rootKey;
  switchFolder(targetKey);
};

/**
 * 同步文件树：清空缓存并重新加载
 */
const handleSync = async () => {
  try {
    Message.loading('Syncing with server...');

    // 清空缓存
    await invalidateFileTreeCache(PROJECT_ID);
    console.log('Cache invalidated for project:', PROJECT_ID);

    // 重新加载数据
    await fileTree.refreshTreeData(true);
    console.log('File tree refreshed');

  } catch (err) {
    console.error('Sync failed:', err);
    Message.error('Failed to sync: ' + (err.message || 'Unknown error'));
  }
};
</script>
