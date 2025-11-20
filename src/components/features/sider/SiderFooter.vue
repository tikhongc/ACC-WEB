<template>
  <div class="footer-panel">
    <a-button class="del-btn-panel" type="outline" long>
      <template #icon>
        <icon-delete />
      </template>
      Recycle Bin
    </a-button>
    <div>
      <div class="header-meta">{{ usedText }} / {{ capacityText }}</div>
      <a-progress :percent="percent" :show-text="false" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  usedBytes: {
    type: Number,
    default: 0
  },
  capacityBytes: {
    type: Number,
    default: 1
  }
});

const percent = computed(() => Math.min((props.usedBytes / props.capacityBytes) * 100, 100));

const formatBytes = (value) => {
  const gb = value / (1024 * 1024 * 1024);
  return `${gb.toFixed(2)}G`;
};

const usedText = computed(() => formatBytes(props.usedBytes));
const capacityText = computed(() => formatBytes(props.capacityBytes));
</script>
