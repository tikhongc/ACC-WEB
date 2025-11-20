<template>
  <svg class="arco-icon" :class="[`arco-icon-${name}`]" :style="iconStyle">
    <use :xlink:href="`#${name}`"></use>
  </svg>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  size: {
    type: [Number, String],
    default: 20
  }
});

const iconStyle = computed(() => {
  const val = typeof props.size === 'number' ? `${props.size}px` : props.size;
  return {
    width: val,
    height: val
  };
});
</script>
