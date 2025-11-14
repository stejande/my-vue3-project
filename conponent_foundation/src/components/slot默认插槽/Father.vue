<script setup>
import { ref } from 'vue';
import Child from './Child.vue';
import img1 from '../../assets/images/fish.webp'
import video from '../../assets/video/elroy.webm'
const games=ref([
    {id:1,name:'星露谷物语'},
    {id:2,name:'潜水员戴夫'},
    {id:3,name:'塞尔达传说'},
    {id:4,name:'马里奥赛车'},
    {id:5,name:'多洛可小镇'},
])
</script>
<template>
    <div class="wrap">
        <h2>父组件</h2>
        <div class="con">
        <Child title="今日热门游戏">
            <ul>
                <li v-for="g in games":key="g.id">{{ g.name }}</li>
            </ul>
        </Child>
        <Child title="今日热门美食">
            <img:src="img1" alt=""/>
        </Child>
        <Child title="今日热门视频">
            <video:src="video" controls/>
        </Child>
        </div>
    </div>
</template>
<style scoped>
.wrap{
    height:500px;
    background-color: #ebeaea;
    border-radius: 10px;
    box-shadow: 0 0 10px;
    padding: 10px;
}
.con{
    display: flex;
    justify-content: space-around;
}
img{
    width:100%;
}

</style>