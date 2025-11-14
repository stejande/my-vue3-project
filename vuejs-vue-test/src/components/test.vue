<template>
    <nav class="navbar navbar-expand-sm" style="background-color: #4F94CD;">
    <ul class="navbar-nav w-100 d-flex  justify-content-betweenß">
    <li class="nav-item active flex-fill text-center">
      <a class="nav-link" href="#">学校概况</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">教学单位</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">教育教学</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">科学研究</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">校园文化</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">师资队伍</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">招生就业</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">合作交流</a>
    </li>
    <li class="nav-item flex-fill text-center">
      <a class="nav-link" href="#">快速服务</a>
    </li>
  </ul>
</nav>
</template>

<style>
  /* 设置导航链接默认黑色 */
  .navbar .nav-link {
    color: black !important;
  }
  
  /* 设置禁用链接的样式 */
  .navbar .nav-link.disabled {
    color: rgba(0, 0, 0, 0.5) !important;
  }
  
  /* 鼠标悬停时文字变白（错误效果：整个导航栏都变白了）
  .navbar:hover .nav-link:not(.disabled) {
    color: white !important;
  } */
   /* 仅悬停的单个导航项变白 */
.nav-item:hover .nav-link:not(.disabled) {
  color: white !important;
}
  
  /* 鼠标悬停时禁用链接保持半透明黑色 */
  .navbar:hover .nav-link.disabled {
    color: rgba(0, 0, 0, 0.5) !important;
  }

  /* 添加间距优化 */
.nav-item {
  padding: 0 5px; /* 左右间距 */
}
.nav-link {
  white-space: nowrap; /* 防止文字换行 */
}
</style>