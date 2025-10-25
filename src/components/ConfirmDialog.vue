<script setup lang="ts">
defineProps<{
  confirmDelete: () => void
  centerDialogVisible: boolean
}>()

const emit = defineEmits(['update:centerDialogVisible'])
</script>

<template>
  <!-- Single Delete Confirmation Dialog -->
  <el-dialog
    :model-value="centerDialogVisible"
    @update:model-value="emit('update:centerDialogVisible', $event)"
    title="Delete Task"
    max-width="500"
    align-center
  >
    <span> Are you sure you want to delete this task? </span>
    <template #footer>
      <div class="dialog-footer flex justify-end space-x-1">
        <el-button @click="emit('update:centerDialogVisible', false)">Cancel</el-button>
        <el-button type="danger" @click="confirmDelete"> Delete </el-button>
      </div>
    </template>
  </el-dialog>
</template>
