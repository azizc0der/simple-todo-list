import { defineStore } from 'pinia'
import { nanoid } from 'nanoid'

interface TodoState {
  id: string
  title: string
  completed: boolean
}

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [] as TodoState[],
  }),
  getters: {
    activeTodos: (state) => {
      return state.todos.filter(todo => !todo.completed)
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.completed)
    }
  },
  actions: {
    addTodo(todo: Omit<TodoState, 'id'>) {
      this.todos.push({
        id: nanoid(),
        ...todo
      })
    },
    removeTodo(id: string) {
      this.todos = this.todos.filter(todo => todo.id !== id)
    },
    editTodo(id: string, updates: Partial<TodoState>) {
      const todo = this.todos.find(todo => todo.id === id)
      if (todo) {
        Object.assign(todo, updates)
      }
    },
    toggleTodo(id: string) {
      const todo = this.todos.find(todo => todo.id === id)
      if (todo) {
        todo.completed = !todo.completed
      }
    }
  }
})
