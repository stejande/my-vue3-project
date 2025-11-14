<!-- 局部注册 通过 import 语法引入components 中的组件 -->
<template>
    <ToDoHeader />
    <ToDoMain />
    <ToDoFooter />
</template>
<script setup>
import ToDoHeader from '/components/ToDoHeader.vue'
import ToDoMain from '/components/ToDoMain.vue'
import ToDoFooter from '/components/ToDoFooter.vue'
</script>