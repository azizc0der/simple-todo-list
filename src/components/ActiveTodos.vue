<script setup lang="ts">
import { useTodoStore } from '@/store/todoStore'

const todoStore = useTodoStore()

defineProps<{
  todoRef: string
  editingId: string | null
}>()

const emit = defineEmits(['update:todoRef', 'update:editingId'])

const startEdit = (todo: { id: string; title: string }) => {
  emit('update:editingId', todo.id)
  emit('update:todoRef', todo.title)
}

const deleteTodo = (id: string) => {
  todoStore.removeTodo(id)
}
</script>

<template>
  <!-- Active Todos -->
  <div class="shadow-lg rounded-lg p-6 bg-white">
    <h3 class="text-xl font-semibold text-gray-800 mb-4">Active Tasks</h3>
    <div v-if="todoStore.activeTodos.length === 0" class="text-gray-500 text-center py-4">
      No active tasks
    </div>
    <div v-else class="md:space-y-3">
      <div
        v-for="todo in todoStore.activeTodos"
        :key="todo.id"
        class="flex items-center justify-between p-1 md:p-3 hover:bg-gray-50 rounded-lg transition-colors"
      >
        <div class="flex items-center space-x-3 flex-1">
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="todoStore.toggleTodo(todo.id)"
            class="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
            :disabled="editingId === todo.id"
          />
          <span :class="{
            'line-through text-gray-400': todo.completed,
            'font-medium text-blue-600': editingId === todo.id
          }">
            {{ todo.title }}
          </span>
        </div>
        <div class="flex items-center space-x-2">
          <button
            @click="startEdit(todo)"
            class="cursor-pointer p-1 text-blue-500 hover:text-blue-700 transition-colors"
            :disabled="editingId !== null && editingId !== todo.id"
            :title="editingId && editingId !== todo.id ? 'Finish editing first' : 'Edit task'"
          >
            <i class="pi pi-pencil"></i>
          </button>
          <button
            @click="deleteTodo(todo.id)"
            class="cursor-pointer p-1 text-red-500 hover:text-red-700 transition-colors"
            :disabled="editingId !== null"
            :title="editingId ? 'Finish editing first' : 'Delete task'"
          >
            <i class="pi pi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
