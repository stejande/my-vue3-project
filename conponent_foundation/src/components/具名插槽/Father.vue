<!-- <script setup>
import { ref } from 'vue';
import Child from './Child.vue';
import img1 from '../../assets/images/fish.webp'
import video from '../../assets/videos/elroy.webm'
const games=ref([
    {id:1,name:'星露谷物语'},
    {id:2,name:'潜水员戴夫'},
    {id:3,name:'塞尔达传说'},
    {id:4,name:'马里奥赛车'},
    {id:5,name:'多洛可小镇'},
])
</script>
<template>
    <p>Debug: {{ games }}</p>
    <div class="wrap">
        <h2>父组件</h2>
        <div class="con">
            <Child>
                <template #h3>今日热门游戏</template>
                <template #content>
                    <ul>
                        <li v-for="g in games":key="g.id">{{ g.name }}</li>
                    </ul>
                </template>
            </Child>
            <Child>
                <template #h3>今日热门美食</template>
                <template #content>
                    <ul>
                        <img:src="img1" alt=""/>
                    </ul>
                </template>
            </Child>
            <Child>
                <template #h3>今日热门视频</template>
                <template #content>
                    <ul>
                        <video :src="video" controls></video>
                    </ul>
                </template>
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

</style> -->
<!-- <template>
    <div>
      <h2>父组件</h2>
      <Child>
        <template #h3>测试标题</template>
        <template #content>测试内容</template>
      </Child>
    </div>
  </template> -->
  <!-- Child.vue -->
<template>
    <div class="box">
      <h3><slot name="h3">默认标题</slot></h3>
      <slot name="content">默认内容</slot>
    </div>
  </template>