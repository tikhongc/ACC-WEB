<template>
  <a-dropdown class="context-menu" trigger="click" position="br">
    <slot />
    <template #content>
      <a-doption>Rename</a-doption>
      <a-doption>Update</a-doption>
      <a-doption>Copy</a-doption>
      <a-doption>Move</a-doption>
      <a-doption @click="handlePermission">Permission</a-doption>
      <a-doption>Details</a-doption>
      <a-doption class="danger-option">Move to Recycle Bin</a-doption>
    </template>
  </a-dropdown>
</template>

<script setup>
const emit = defineEmits(['show-permission']);

const handlePermission = () => {
  emit('show-permission');
};
</script>

<style scoped>
.danger-option {
  color: rgb(var(--danger-6));
}

:deep(.arco-dropdown-list) {
  width: 90px;
  max-height: 214px;
}

:deep(.arco-dropdown-option) {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: 0 12px;
  color: var(--color-text-1);
  font-size: 14px;
  line-height: 36px;
  height: 36px;
  text-align: left;
  background-color: transparent;
  cursor: pointer;
}

</style>
