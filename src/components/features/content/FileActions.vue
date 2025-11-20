<template>
  <div class="action-panel">
    <a-space size="small" class="action-buttons">
      <a-button type="primary" shape="round">
        <template #icon>
          <icon-upload />
        </template>
        Upload
      </a-button>
      <a-button shape="round" type="outline">
        <template #icon>
          <icon-plus />
        </template>
        New Folder
      </a-button>
      <a-button shape="round" type="outline" @click="$emit('sync')">
        <template #icon>
          <icon-sync />
        </template>
        Refresh
      </a-button>
    </a-space>
    <a-space size="small" align="center">
      <a-button shape="circle" type="text" @click="$emit('refresh')">
        <icon-refresh />
      </a-button>
      <a-input-search
        allow-clear
        size="large"
        class="search-input"
        placeholder="Search files"
        :model-value="search"
        @change="val => emitSearch(val)"
        @search="val => emitSearch(val)"
      >
        <template #suffix>
          <span class="arco-input-word-limit">{{ (search || '').length }}/50</span>
        </template>
      </a-input-search>
    </a-space>
  </div>
</template>

<script setup>
const props = defineProps({
  search: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['search', 'refresh', 'sync']);

const emitSearch = (val) => {
  emit('search', val ?? '');
};
</script>
