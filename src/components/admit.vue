<template>
  <div class="admit-layout">
    <el-container>
      <el-aside class="layout-aside"
      :width="titleStore.isCollapse ? '24px' : '230px'">

        <Aside></Aside>
      </el-aside>
      <el-container>
        <el-header>
            <Header></Header>
        </el-header>
        <el-main>
            <Main></Main>
        </el-main>

      </el-container>
    </el-container>
  </div>
</template>
<script setup lang="ts">
import Aside from './admit/aside.vue'
import Header from './admit/header.vue'
import Main from './admit/main.vue'
import { useTitleStore } from '@/stores/title'
const titleStore = useTitleStore()
</script>
<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.admit-layout {
height: 100vh;
}
.el-aside {
    height: 100%;
    width: var(--el-aside-width, 240px);
    position: sticky;
    z-index: 100;
    top: 0;
    
}
.layout-aside{
    overflow: hidden;
    transition: width 0.3s ease;
}
.el-main{
    margin-left: 20px;
    margin-top: 40px;
    background: #e8eaec;
    border-radius: 5px;
    overflow: auto;
}
.el-header{
    position: sticky;
    z-index: 100;
    top: 0;
}


</style>