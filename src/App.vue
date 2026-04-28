<script setup>
import { ref, computed } from 'vue'
import KanbanColumn from './components/KanbanColumn.vue'
import { useKanban } from './composables/useKanban'

const { tasks, addTask, updateTask, deleteTask, moveTask, getTasksByStatus } = useKanban()

const newTaskTitle = ref('')

const todoTasks = computed(() => getTasksByStatus('todo'))
const inProgressTasks = computed(() => getTasksByStatus('in-progress'))
const doneTasks = computed(() => getTasksByStatus('done'))

function handleAddTask() {
  if (newTaskTitle.value.trim()) {
    addTask(newTaskTitle.value)
    newTaskTitle.value = ''
  }
}

function handleMoveTask(taskId, newStatus) {
  moveTask(taskId, newStatus)
}
</script>

<template>
  <div class="kanban-board">
    <KanbanColumn
      title="To Do"
      status="todo"
      :tasks="todoTasks"
      @add-task="handleAddTask"
      @update-new-task-title="newTaskTitle = $event"
      :new-task-title="newTaskTitle"
      @edit-task="updateTask"
      @delete-task="deleteTask"
      @move-task="handleMoveTask"
    />
    <KanbanColumn
      title="In Progress"
      status="in-progress"
      :tasks="inProgressTasks"
      @edit-task="updateTask"
      @delete-task="deleteTask"
      @move-task="handleMoveTask"
    />
    <KanbanColumn
      title="Done"
      status="done"
      :tasks="doneTasks"
      @edit-task="updateTask"
      @delete-task="deleteTask"
      @move-task="handleMoveTask"
    />
  </div>
</template>
