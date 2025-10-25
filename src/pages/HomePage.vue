<script setup lang="ts">
import { ref } from 'vue'
import { nanoid } from 'nanoid'
import AddTodo from '@components/AddTodo.vue'
import ActiveTodos from '@components/ActiveTodos.vue'
import { useTodoStore } from '@store/todoStore'
import CompletedTodos from '@components/CompletedTodos.vue'

const todoStore = useTodoStore()
const todoRef = ref<string>('')
const editingId = ref<string | null>(null)

const addTodo = () => {
  const trimmed = todoRef.value.trim()
  if (trimmed !== '') {
    if (editingId.value) {
      todoStore.editTodo(editingId.value, { title: trimmed })
      editingId.value = null
    } else {
      todoStore.addTodo({
        id: nanoid(),
        title: trimmed,
        completed: false,
      })
    }
    todoRef.value = ''
  }
}

const cancelEdit = () => {
  editingId.value = null
  todoRef.value = ''
}
</script>

<template>
  <div class="container !mt-[30px]">
    <h1 class="text-[24px] font-bold text-center">Simple Todo list</h1>
    <AddTodo
      v-model:todoRef="todoRef"
      :is-editing="!!editingId"
      @add-todo="addTodo"
      @cancel-edit="cancelEdit"
    />
    <div class="mt-[12px] grid grid-cols-1 md:grid-cols-2 gap-4">
      <ActiveTodos
        v-model:todoRef="todoRef"
        v-model:editingId="editingId"
      />
      <CompletedTodos
        v-model:todoRef="todoRef"
        v-model:editingId="editingId"
      />
    </div>

  </div>
</template>

<style></style>
