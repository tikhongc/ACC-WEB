<template>
  <div class="home-menu">
    <div class="full-container">
      <a-spin style="flex: 1 1 0%; height: 1px;">
        <div class="sider-body">
          <a-scrollbar style="height: 100%;">
            <div class="tree">
              <FileTree
                :data="treeData"
                :default-key="defaultKey"
                @select="$emit('folder-select', $event)"
                @expand="$emit('folder-expand', $event)"
              />
            </div>
          </a-scrollbar>
        </div>
      </a-spin>
      <SiderFooter :used-bytes="usedBytes" :capacity-bytes="capacityBytes" />
    </div>
  </div>
</template>

<script setup>
import FileTree from './FileTree.vue';
import SiderFooter from './SiderFooter.vue';

defineProps({
  treeData: {
    type: Array,
    default: () => []
  },
  defaultKey: {
    type: String,
    default: 'root'
  },
  usedBytes: {
    type: Number,
    default: 0
  },
  capacityBytes: {
    type: Number,
    default: 1
  }
});
</script>
