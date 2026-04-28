<script setup>
const props = defineProps({
  task: Object
})

const emit = defineEmits(['edit', 'delete'])

function handleDragStart(e) {
  e.dataTransfer.setData('text/plain', props.task.id)
  e.dataTransfer.effectAllowed = 'move'
  e.target.classList.add('dragging')
}

function handleDragEnd(e) {
  e.target.classList.remove('dragging')
}
</script>

<template>
  <div
    class="task-card"
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <div class="task-title">{{ task.title }}</div>
    <div class="task-actions">
      <button class="edit-btn" @click="emit('edit')">编辑</button>
      <button class="delete-btn" @click="emit('delete', task.id)">删除</button>
    </div>
  </div>
</template>
