<template>
  <div class="container-breadcrumb">
    <a-breadcrumb>
      <a-breadcrumb-item v-for="(segment, index) in segments" :key="segment">
        <a-space align="center" size="mini" @click="handleClick(index)" style="cursor: pointer">
          <icon-home v-if="index === 0" />
          <span>{{ segment }}</span>
          <icon-down v-if="index === 0" />
        </a-space>
      </a-breadcrumb-item>
    </a-breadcrumb>
  </div>
</template>

<script setup>
const props = defineProps({
  segments: {
    type: Array,
    default: () => ['All Files']
  }
});

const emit = defineEmits(['navigate']);

const handleClick = (index) => {
  emit('navigate', index);
};
</script>
