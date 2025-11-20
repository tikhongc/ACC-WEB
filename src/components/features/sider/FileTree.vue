<template>
  <a-tree
    class="tree"
    show-line
    block-node
    size="medium"
    :field-names="fieldNames"
    :data="processedData"
    :load-more="loadMore"
    v-model:expanded-keys="expanded"
    :default-selected-keys="[defaultKey]"
    @select="keys => $emit('select', keys)"
    @expand="handleExpand"
  />
</template>

<script setup>
import { ref, watch, computed } from 'vue';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  defaultKey: {
    type: String,
    default: 'root'
  }
});

const emit = defineEmits(['select', 'expand']);

const fieldNames = {
  key: 'key',
  title: 'title',
  children: 'children',
  isLeaf: 'isLeaf'
};

// 處理樹數據，確保空文件夾顯示展開圖標
function processTreeData(nodes) {
  if (!nodes || !Array.isArray(nodes)) return [];

  return nodes.map(node => {
    const processed = { ...node };

    // 如果是文件夾（有 children 屬性或 isLeaf 為 false）
    if (processed.isLeaf === false || (processed.children && Array.isArray(processed.children))) {
      // 遞歸處理子節點
      if (processed.children && processed.children.length > 0) {
        processed.children = processTreeData(processed.children);
      } else {
        // 空文件夾：不設置 children，讓 load-more 處理
        // 這樣 Arco Design 會顯示展開圖標
        delete processed.children;
        processed.isLeaf = false;
      }
    }

    return processed;
  });
}

// 處理動態加載（空文件夾展開時調用）
const loadMore = (nodeData) => {
  return new Promise((resolve) => {
    // 空文件夾直接返回空數組
    resolve([]);
  });
}

// 計算處理後的數據
const processedData = computed(() => {
  return processTreeData(props.data);
});

const expanded = ref([props.defaultKey]);

watch(
  () => props.defaultKey,
  (val) => {
    expanded.value = [val];
  }
);

const handleExpand = (keys) => {
  expanded.value = keys;
  emit('expand', keys);
};
</script>
