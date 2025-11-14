<!-- <template>
    <div class="box">
        <h3><slot name="h3"></slot></h3>
        <slot name="content"></slot>
    </div>
</template>
<script setup>
const props=defineProps(['title'])
</script>
<style scoped>
.box{
    width:300px;
    height:300px;
    background-color: pink;
    border-radius: 10px;
    box-shadow: 0 0 10px;
    padding: 10px;
}
.box h3{
    background-color: aqua;
    color:brown;
    text-align: center;
}
</style> -->
<!-- Child.vue 临时修改为 -->
<template>
    <div class="box">
      <h3>TEST</h3>
      <p>测试内容</p>
    </div>
  </template>