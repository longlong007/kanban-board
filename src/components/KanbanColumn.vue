<script setup>
import { ref } from 'vue'
import TaskCard from './TaskCard.vue'

const props = defineProps({
  title: String,
  status: String,
  tasks: Array,
  newTaskTitle: String,
  showAddForm: Boolean
})

const emit = defineEmits(['add-task', 'update-new-task-title', 'edit-task', 'delete-task', 'move-task'])

const isDragOver = ref(false)
const showModal = ref(false)
const editingTask = ref(null)
const editedTitle = ref('')

function handleDragOver(e) {
  e.preventDefault()
  isDragOver.value = true
}

function handleDragLeave() {
  isDragOver.value = false
}

function handleDrop(e) {
  e.preventDefault()
  isDragOver.value = false
  const taskId = e.dataTransfer.getData('text/plain')
  if (taskId) {
    emit('move-task', taskId, props.status)
  }
}

function handleAddClick() {
  emit('add-task')
}

function handleInput(e) {
  emit('update-new-task-title', e.target.value)
}

function openEditModal(task) {
  editingTask.value = task
  editedTitle.value = task.title
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editingTask.value = null
  editedTitle.value = ''
}

function saveEdit() {
  if (editingTask.value && editedTitle.value.trim()) {
    emit('edit-task', editingTask.value.id, editedTitle.value)
    closeModal()
  }
}

function handleDelete(taskId) {
  emit('delete-task', taskId)
}
</script>

<template>
  <div
    class="kanban-column"
    :class="{
      'column-todo': status === 'todo',
      'column-progress': status === 'in-progress',
      'column-done': status === 'done',
      'drag-over': isDragOver
    }"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
  >
    <div class="column-header">
      <span>{{ title }}</span>
      <span class="task-count">{{ tasks.length }}</span>
    </div>

    <div class="task-list">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @edit="openEditModal(task)"
        @delete="handleDelete"
      />
    </div>

    <div v-if="status === 'todo'" class="add-task-form">
      <input
        type="text"
        :value="newTaskTitle"
        @input="handleInput"
        @keyup.enter="handleAddClick"
        placeholder="输入新任务..."
      />
      <button
        class="add-task-btn"
        @click="handleAddClick"
        :disabled="!newTaskTitle.trim()"
      >
        添加任务
      </button>
    </div>

    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal">
        <h3>编辑任务</h3>
        <input
          type="text"
          v-model="editedTitle"
          @keyup.enter="saveEdit"
          placeholder="输入任务标题..."
        />
        <div class="modal-actions">
          <button class="cancel-btn" @click="closeModal">取消</button>
          <button class="save-btn" @click="saveEdit">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>
