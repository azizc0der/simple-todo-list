<script setup lang="ts">
const props = defineProps<{
  todoRef: string
  isEditing: boolean
}>()

const emit = defineEmits<{
  'update:todoRef': [value: string]
  'add-todo': []
  'cancel-edit': []
}>()

const handleInput = (e: Event) => {
  emit('update:todoRef', (e.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="relative max-w-[600px] mx-auto !mt-[8px]">
    <div class="flex items-center gap-2">
      <input
        :value="todoRef"
        @input="handleInput"
        class="flex-1 border border-[#bbb] focus:outline-0 rounded-[4px] px-[12px] py-[8px]"
        type="text"
        :placeholder="isEditing ? 'Edit task...' : 'Add todo...'"
        @keyup.enter="$emit('add-todo')"
      />
      <button
        v-if="isEditing"
        @click="$emit('cancel-edit')"
        class="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-[4px] transition-colors"
      >
        <i class="pi pi-times"></i>
      </button>
      <button
        @click="$emit('add-todo')"
        class="px-4 py-2 bg-[#5d78ff] text-white hover:bg-[#4a63d8] rounded-[4px] transition-colors"
      >
        <span v-if="isEditing"><i class="pi pi-check"></i></span>
        <span v-else>Add</span>
      </button>
    </div>
  </div>
</template>

<style></style>
