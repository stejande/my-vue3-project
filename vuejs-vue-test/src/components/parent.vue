<template>
    <p>父组件</p>
    <Child:baobei="bao" :money="m" :jiangshan="jshan"/>
</template>

<script setup>
import { ref } from 'vue';
import child from './child.vue';
const bao=ref('玉玺')
const m=ref(200)
const jshan=ref(['江苏','山东','安徽'])
</script>