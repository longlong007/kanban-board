import { ref, watch } from 'vue'

const STORAGE_KEY = 'kanban-tasks'

const defaultTasks = [
  { id: '1', title: '学习 Vue 3', status: 'todo' },
  { id: '2', title: '完成项目搭建', status: 'todo' },
  { id: '3', title: '实现拖拽功能', status: 'in-progress' },
  { id: '4', title: '编写文档', status: 'done' }
]

export function useKanban() {
  const tasks = ref(loadTasks())

  function loadTasks() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (e) {
      console.error('Failed to load tasks:', e)
    }
    return [...defaultTasks]
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.value))
    } catch (e) {
      console.error('Failed to save tasks:', e)
    }
  }

  watch(tasks, saveTasks, { deep: true })

  function addTask(title) {
    if (!title.trim()) return
    tasks.value.push({
      id: Date.now().toString(),
      title: title.trim(),
      status: 'todo'
    })
  }

  function updateTask(id, title) {
    const task = tasks.value.find(t => t.id === id)
    if (task && title.trim()) {
      task.title = title.trim()
    }
  }

  function deleteTask(id) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
  }

  function moveTask(taskId, newStatus) {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      task.status = newStatus
    }
  }

  function getTasksByStatus(status) {
    return tasks.value.filter(t => t.status === status)
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByStatus
  }
}
