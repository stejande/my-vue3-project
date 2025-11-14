<template>
    <div class="con">container</div>
</template>

<script setup>
import { onBeforeMount,onMounted } from 'vue';

onBeforeMount(()=>{
    console.log('前',document.querySelector('.con'))
})
onMounted(()=>{
    console.log('后',document.querySelector('.con'))
})
</script>