<template>
<p>子组件</p>
<p>{{ baobei }}</p>
<p>{{ money }}</p>
<ul>
    <li v-for="item in jiangshan">{{ item }}</li>
</ul>
</template>

<script setup>
const props=defineProps(['baobei','money','jiangshan'])
</script>