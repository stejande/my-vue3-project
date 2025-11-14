<template>
    <div class="box">
        <h3>{{ title }}</h3>
        <slot></slot>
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
</style>