<template>
    <p>父亲</p>
    <Zi @demo="fn"/>
</template>
<script setup>
import Zi from 'Zi.vue';
const fn=(d)=>{
    console.log(d)
}
</script>