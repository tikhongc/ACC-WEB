<template>
  <div class="table-wrapper">
    <a-table
      row-key="key"
      :columns="columns"
      :data="files"
      :pagination="false"
      bordered
      hoverable
      :row-selection="rowSelection"
      :scroll="{ x: 1800, y: 480 }"
      table-layout-fixed
      size="large"
      @row-click="handleRowClick"
    >
      <template #name="{ record }">
        <div class="file-card">
          <SvgIcon :name="record.icon" class="file-icon" :size="24" />
          <a-space align="center" size="mini">
            <span class="file-name-text">{{ record.name }}</span>
            <icon-lock v-if="record.locked" />
          </a-space>
        </div>
      </template>

      <template #version="{ record }">
        <a-tag v-if="record.version" size="small" bordered>{{ record.version }}</a-tag>
        <span v-else class="header-meta">--</span>
      </template>

      <template #size="{ record }">
        <span class="header-meta">{{ record.size || '--' }}</span>
      </template>

      <template #reviewState="{ record }">
        <a-tag
          v-if="resolveReviewState(record)"
          size="small"
          status="warning"
          :bordered="false"
          class="review-tag"
        >
          {{ resolveReviewState(record) }}
        </a-tag>
      </template>

      <template #lastModifier="{ record }">
        <span>{{ record.lastModifier || '--' }}</span>
      </template>

      <template #updatedAt="{ record }">
        <span class="header-meta">{{ record.updatedAt || '--' }}</span>
      </template>

      <template #operations="{ record }">
        <a-space size="4">
          <a-button shape="circle" type="text" @click.stop="handleDownload(record)">
            <icon-download />
          </a-button>
          <FileContextMenu @show-permission="emit('show-permission', record)">
            <a-button shape="circle" type="text" @click.stop>
              <icon-more />
            </a-button>
          </FileContextMenu>
        </a-space>
      </template>
    </a-table>

    <div class="table-pagination">
      <a-pagination
        :total="files.length"
        :page-size="pageSize"
        :current="currentPage"
        show-total
        show-page-size
        show-jumper
        size="medium"
        @change="page => emit('page-change', page)"
      />
    </div>
  </div>
</template>

<script setup>
import { Message } from '@arco-design/web-vue';
import { computed, h } from 'vue';
import SvgIcon from '../../common/SvgIcon.vue';
import FileContextMenu from './FileContextMenu.vue';
import { generateViewerUrl } from '../../../api/forgeViewerService';
import { downloadFile } from '../../../api/fileDownloadService';

const props = defineProps({
  files: {
    type: Array,
    default: () => []
  },
  customAttributes: {
    type: Array,
    default: () => []
  },
  rowSelection: {
    type: Object,
    default: () => ({ type: 'checkbox', width: 40 })
  },
  pageSize: {
    type: Number,
    default: 20
  },
  currentPage: {
    type: Number,
    default: 1
  },
  projectId: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['row-click', 'download', 'page-change', 'show-permission']);

/**
 * 处理文件行点击事件
 * 获取文件的 URN，调用后端 API 生成 Forge Viewer URL，然后在新标签页打开
 */
const handleRowClick = async (record) => {
  // 触发原有的 row-click 事件
  emit('row-click', record);

  // 检查是否为文件夹
  if (record?.type === 'folder' || record?.isFolder) {
    console.log('Clicked on folder, skipping viewer:', record);
    return;
  }

  // 从文件数据中提取正确的 URN
  // 优先使用 urn 字段（fs.file 格式），而不是 id/key（dm.lineage 格式）
  let urn = record?.urn || record?.URN;

  if (!urn) {
    console.warn('File does not have URN, cannot open viewer:', record);
    Message.warning('此文件无法预览（缺少 URN）');
    return;
  }

  try {
    console.log('Generating viewer URL for:', {
      fileName: record.name,
      urn: urn,
      fileId: record.id
    });

    // 调用后端 API 生成 Forge Viewer URL
    const response = await generateViewerUrl(urn, {
      useCurrentToken: true
    });

    if (response.success && response.data?.viewer_url) {
      const viewerUrl = response.data.viewer_url;

      // 在新标签页打开 Forge Viewer
      window.open(viewerUrl, '_blank', 'noopener,noreferrer');

      console.log('Viewer URL generated successfully:', {
        urn,
        viewerUrl,
        fileName: record.name
      });
    } else {
      throw new Error('Failed to generate viewer URL');
    }
  } catch (error) {
    console.error('Failed to open Forge Viewer:', error);
    Message.error(`无法打开预览: ${error.message || '未知错误'}`);
  }
};

/**
 * 處理文件下載事件
 * 調用後端 API 下載文件
 */
const handleDownload = async (record) => {
  // 檢查是否為文件夾
  if (record?.type === 'folder' || record?.isFolder) {
    console.log('Cannot download folder:', record);
    Message.warning('文件夾無法下載');
    return;
  }

  // 從文件數據中提取正確的 URN
  let urn = record?.urn || record?.URN;

  if (!urn) {
    console.warn('File does not have URN, cannot download:', record);
    Message.warning('此文件無法下載（缺少 URN）');
    return;
  }

  try {
    console.log('Downloading file:', {
      fileName: record.name,
      urn: urn,
      projectId: props.projectId
    });

    // 顯示下載中提示
    Message.loading({
      content: `正在下載 ${record.name}...`,
      duration: 0, // 不自動關閉
      id: 'download-message'
    });

    // 調用後端 API 下載文件
    await downloadFile(urn, props.projectId, record.name);

    // 關閉加載提示並顯示成功消息
    Message.clear();
    Message.success(`${record.name} 下載成功`);

    console.log('File downloaded successfully:', record.name);
  } catch (error) {
    // 關閉加載提示
    Message.clear();
    console.error('Failed to download file:', error);
    Message.error(`下載失敗: ${error.message || '未知錯誤'}`);
  }
};

const resolveReviewState = (record) => {
  const state = (record?.reviewState ?? record?.reviewstate ?? record?.review_state ?? '').trim();
  if (!state) return '';

  const normalized = state.replace(/\s+/g, '').toLowerCase();
  if (normalized === 'notinreview') return '';
  if (normalized === 'inreview') return 'In Review';
  return state;
};

const columns = computed(() => {
  const base = [
    { title: 'Name', dataIndex: 'name', slotName: 'name', sorter: true, width: 400 },
    { title: 'Version', dataIndex: 'version', slotName: 'version', width: 70 },
    { title: 'Size', dataIndex: 'size', slotName: 'size', sorter: true, width: 100 },
    { title: 'Review State', dataIndex: 'reviewState', slotName: 'reviewState', width: 120 },
    { title: 'Creator', dataIndex: 'owner', width: 140 },
    { title: 'Updated', dataIndex: 'updatedAt', slotName: 'updatedAt', sorter: true, width: 180 },
    { title: 'Updated By', dataIndex: 'lastModifier', slotName: 'lastModifier', width: 160 }
  ];

  const customCols = (props.customAttributes || []).map((attr) => ({
    title: attr.name || 'Custom',
    dataIndex: `ca_${attr.attr_id || attr.name}`,
    width: 160,
    render: ({ record }) => {
      const val =
        (record.customAttributeValues || []).find((v) => v.name === attr.name) || {};
      const resolved =
        val.value ??
        val.value_number ??
        val.value_boolean ??
        val.value_date ??
        (Array.isArray(val.value_array) ? val.value_array.join(', ') : val.value_array);
      return h('span', resolved ?? '--');
    }
  }));

  base.push(...customCols);
  base.push({
    title: 'Actions',
    dataIndex: 'operations',
    slotName: 'operations',
    width: 110,
    align: 'center',
    fixed: 'right'
  });
  return base;
});
</script>

<style scoped>
.review-tag {
  min-width: 78px;
  text-align: center;
  font-weight: 600;
  letter-spacing: 0.2px;
}
</style>
