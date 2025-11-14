<template>
  <ToDoHeader @addTodo="addTodo" />
  <ToDoMain :list="showList" @delToDo="delToDo" />
  <ToDoFooter :lastLength="lastLength" :status="status" @updateStatus="updateStatus" @clearAllTasks="clearAllTasks" />
</template>

<script setup>
import ToDoHeader from './components/ToDoHeader.vue'
import ToDoMain from './components/ToDoMain.vue'
import ToDoFooter from './components/ToDoFooter.vue'

import { ref, computed } from 'vue'

const status = ref('all')
const list = ref([
  { id: 1, name: '晨练', done: false },
  { id: 2, name: '练书法', done: true },
  { id: 3, name: '完成Vue.js组件部分习题', done: false },
])

const addTodo = name => {
  list.value.push({ name, done: false, id: ~~(Math.random() * 1000) })
}

const delToDo = id => {
  list.value = list.value.filter(item => item.id !== id)
}

const lastLength = computed(() => {
  return list.value.filter(item => !item.done).length
})

const showList = computed(() => {
  if (status.value === 'all') {
    return list.value;
  }
  if (status.value === 'active') {
    return list.value.filter(item => !item.done)
  }
  if (status.value === 'completed') {
    return list.value.filter(item => item.done)
  }
  if (status.value === 'clear') {
    return list.value.filter(item => item.done)
  }
})

const updateStatus = (status1) => {
  status.value = status1
}

const clearAllTasks = () => {
  list.value = []
  console.log('Cleared all tasks:', list.value) // 添加日志以确认操作是否执行
}
</script>