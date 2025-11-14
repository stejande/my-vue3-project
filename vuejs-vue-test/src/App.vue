<!-- <template>
  <img alt="Vue logo" src="./assets/logo.png" />
  <HelloWorld msg="Hello Vue 3.0 + Vite" />
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'

export default {
  name: 'App',
  components: {
    HelloWorld
  }
}
</script> -->
<template>
  <div class="container mx-auto p-8">
    <h1 class="text-3xl font-bold text-center text-red-600 mb-6">小黑记事本</h1>
    <div class="flex mb-4">
      <input
        v-model="newTask"
        type="text"
        placeholder="请输入任务"
        class="flex-1 p-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-red-500 focus:border-red-500"
        @keyup.enter="addTask"
      >
      <button
        @click="addTask"
        class="px-6 py-3 bg-red-600 text-white rounded-r-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      >
        <i class="fa-solid fa-plus"></i> 添加任务
      </button>
    </div>
    <ul class="bg-white rounded-md shadow-md overflow-hidden">
      <li
        v-for="(task, index) in tasks"
        :key="index"
        class="p-4 border-b border-gray-200 flex items-center justify-between"
      >
        <span>{{ task }}</span>
        <button
          @click="removeTask(index)"
          class="text-red-600 hover:text-red-700"
        >
          <i class="fa-solid fa-trash"></i>
        </button>
      </li>
    </ul>
    <div class="text-gray-600 mt-4">{{ taskCount }} items left</div>
    <button
      @click="clearTasks"
      class="mt-4 px-6 py-3 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
    >
      <i class="fa-solid fa-trash"></i> Clear
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const newTask = ref('')
const tasks = ref([])

const taskCount = computed(() => tasks.value.length)

const addTask = () => {
  if (newTask.value.trim()) {
    tasks.value.push(newTask.value.trim())
    newTask.value = ''
  }
}

const removeTask = (index) => {
  tasks.value.splice(index, 1)
}

const clearTasks = () => {
  tasks.value = []
}
</script>

<style>
@import 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css';
</style>
