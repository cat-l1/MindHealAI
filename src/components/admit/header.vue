<template>
    <div class="header">
    <div class="leftHeader">
     <button class="menu-btn" @click="toggleAside">

      <!-- ✅ 换成 Element Plus 官方图标 -->
      <el-icon>
        <Fold />
      </el-icon>
    </button>
     <h2>{{titleStore.title}}</h2>
    </div>
    <div class="rightHeader">
     <img src="../../images/switch.png" alt="未加载成功">
     
<el-dropdown>
    <span class="el-dropdown-link">
     Admit
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
        
      </el-dropdown-menu>
    </template>
  </el-dropdown>


    </div>
    </div>
</template>
<script setup lang="ts">
import router from '@/router'
import { Fold,ArrowDown } from '@element-plus/icons-vue'
import { useTitleStore } from '@/stores/title'
import { ElMessageBox } from 'element-plus'
const titleStore = useTitleStore()
//定义一个函数，用于切换侧边栏的折叠状态
const toggleAside = () => {
    titleStore.toggleCollapse()
}
//定义一个函数，用于退出登录
const logout = () => {
    // 确认用户是否要退出登录
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        // 清除本地存储中的 token
        localStorage.removeItem('token')
        // 跳转到登录页面
        router.push('/auth/login')
    }).catch(() => {
        // 用户点击取消，不执行任何操作
    })
}


</script>
<style scoped lang="scss">
.header{
    display: flex;
    align-items: center;
    justify-content: space-between;

    height: 80px;
    background-color: #f5f7fa;
}

.leftHeader{
    display: flex;
    align-items: center;
    justify-content: center;
}
.rightHeader{
    display: flex;
    align-items: center;
    justify-content: center;
}

img{
    width: 30px;
    height: 40px;
    margin-right: 10px;
}









.menu-btn {
    width: 40px;
  height: 40px;
  border: none;
  background: transparent; /* 无背景 */
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8da2c6;
}
.menu-btn:hover {
  color: #5a9bd4;
}
.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}

</style>    

