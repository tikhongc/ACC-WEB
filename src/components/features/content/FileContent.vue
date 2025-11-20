<template>
  <div class="right-side">
    <a-scrollbar style="height: 100%;">
      <div class="content-container">
        <FileBreadcrumb :segments="breadcrumb" @navigate="handleNavigate" />
        <FileActions :search="search" @search="handleSearch" @refresh="handleRefresh" @sync="$emit('sync')" />
        <div class="table-panel">
          <FileTable
            :files="displayFiles"
            :custom-attributes="props.selectedFolder?.customAttributes || []"
            :current-page="currentPage"
            :page-size="pageSize"
            :project-id="props.projectId"
            @row-click="handleRowClick"
            @download="handleDownload"
            @page-change="page => (currentPage = page)"
            @show-permission="handleShowPermission"
          />
        </div>
      </div>
    </a-scrollbar>

    <!-- 權限詳情抽屜 -->
    <PermissionDrawer
      v-model:visible="permissionDrawerVisible"
      :node-id="selectedNodeForPermission?.key || ''"
      :node-name="selectedNodeForPermission?.name || ''"
      :node-type="selectedNodeForPermission?.isFolder ? 'folder' : 'file'"
      @close="permissionDrawerVisible = false"
    />
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import FileActions from './FileActions.vue';
import FileBreadcrumb from './FileBreadcrumb.vue';
import FileTable from './FileTable.vue';
import PermissionDrawer from '../permission/PermissionDrawer.vue';

const props = defineProps({
  selectedFolder: {
    type: Object,
    default: () => ({ breadcrumb: ['All Files'], files: [] })
  },
  projectId: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['navigate-folder', 'sync']);

const search = ref('');
const currentPage = ref(1);
const pageSize = ref(20);
const breadcrumb = ref(props.selectedFolder.breadcrumb || ['All Files']);

// 權限抽屜狀態
const permissionDrawerVisible = ref(false);
const selectedNodeForPermission = ref(null);

watch(
  () => props.selectedFolder,
  (folder) => {
    breadcrumb.value = folder?.breadcrumb || ['All Files'];
    currentPage.value = 1;
    search.value = '';
  },
  { immediate: true, deep: true }
);

const displayFiles = computed(() => {
  const files = props.selectedFolder?.files || [];

  // 调试：打印显示的文件
  if (files.length > 0) {
    console.log('=== Display Files ===');
    console.log('Total files:', files.length);
    console.log('First file:', JSON.parse(JSON.stringify(files[0])));
  }

  if (!search.value) return files;
  const q = search.value.toLowerCase();
  return files.filter((item) => item.name.toLowerCase().includes(q));
});

const handleSearch = (value) => {
  search.value = value;
  currentPage.value = 1;
};

const handleRowClick = (record) => {
  if (record.isFolder) {
    emit('navigate-folder', record);
  }
};

const handleNavigate = (index) => {
  const targetKey = props.selectedFolder?.pathKeys?.[index] || 'root';
  emit('navigate-folder', { key: targetKey });
};

const handleDownload = (record) => {
  console.log('Download', record);
};

const handleRefresh = () => {
  console.log('Refresh requested');
};

const handleShowPermission = (record) => {
  console.log('Show permission for:', record);
  selectedNodeForPermission.value = record;
  permissionDrawerVisible.value = true;
};
</script>
