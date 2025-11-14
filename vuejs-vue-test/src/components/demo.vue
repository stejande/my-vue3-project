<template>
    <p>数字：{{ num }}</p>
    <button @click="add">+1</button>
    <!--鼠标点击按钮，按钮上标着“+1”-->
</template>

<script setup>
import { ref } from 'vue';

const num=ref(0)
const add=()=>{
    num.value++
    //num值+1
}
</script>