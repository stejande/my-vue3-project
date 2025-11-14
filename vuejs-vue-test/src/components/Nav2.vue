<template>
    <nav>
        <a href="#" v-for="item,index in list":class="index==0?'active':''">{{ item.name }}</a>
    </nav>
</template>
<script setup>
import{ref} from 'vue';

const list=[
    {id:1,name:'首页'},
    {id:2,name:'首页'},
    {id:3,name:'首页'},
    {id:4,name:'首页'},
    {id:5,name:'首页'},
]
const activeIndex=ref(0)
const fn=i=>{
    activeIndex.value=i
}
</script>

<style>
*{
    margin:0;
    padding:0;
}
a{
    text-decoration: none;
    color:black;
}
nav{
    display: flex;
    justify-content:space-around;
    height: 50px;
    line-height: 50px;
    background-color: #84a9f3;
    padding: 0 10px;
}
.active{
    color:#fff;
}
</style>