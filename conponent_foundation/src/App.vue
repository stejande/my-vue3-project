<template>
<button @click="showCom=myLeft">展示 myleft 组件</button>
<button @click="showCom=myRight">展示 myr组件</button>
<component :is="showCom"></component>
</template>

<script setup>
import {shallowRef} from 'vue';
import myLeft from "/components/myLeft.vue";
import myRight from "/components/myRight.vue";

const showCom=shallowRef(myLeft)
</script>
