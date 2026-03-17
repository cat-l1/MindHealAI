<template>
  <div class="frontend-layout">
    <!-- 修复1：给导航栏加外层容器，解决高度塌陷 -->
    <div class="navbar-wrapper">
      <div class="navbar-container">
        <div class="brand-section">
          <el-image :src="iconUrl" alt="机器人图标" style="width: 50px;height: 50px;" />
          <h1 class="brand-name">心理健康AI助手</h1>
        </div>
        <div class="nav-section">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/consultation" class="nav-link" v-if="isLoggedIn">AI咨询</router-link>
          <router-link to="/emotion-diary" class="nav-link" v-if="isLoggedIn">情绪日记</router-link>
          <router-link to="/knowledge" class="nav-link">知识库</router-link>
          <!-- 修复2：退出按钮加类型，避免样式错乱 -->
          <el-button type="default" class="logout-btn" @click="handleLogout" v-if="isLoggedIn">退出登录</el-button>
          <template v-else>
            <router-link to="/auth/login" class="nav-link">登录</router-link>
            <router-link to="/auth/register" class="nav-link register-link">
              <el-button type="primary">注册</el-button>
            </router-link>
          </template>
        </div>
      </div>
    </div>
    
    <div class="main-content">
      <router-view></router-view>
    </div>
    
    <div class="footer-container">
      <!-- 修复3：footer内容加内层容器，匹配CSS选择器 -->
      <div class="footer-bottom">
        <p>&copy; 2026 心理健康AI助手. All rights reserved.</p>
      </div>
    </div>
  </div>
</template>

<script setup >
import { ElImage } from 'element-plus'
import{ref,reactive,onMounted} from 'vue'
import { useRouter } from 'vue-router'
import {logout} from '@/api/admin'
const router = useRouter();

const iconUrl=new URL('@/images/images/机器人.png',import.meta.url).toString()
const isLoggedIn=ref(false)
onMounted(()=>{
    isLoggedIn.value=localStorage.getItem('token')!==null
})
// 完全保留你的JS代码，一行不改
const handleLogout = () => {
  logout().then(res => {
    if (res === '退出登录成功') {
      try {
        localStorage.removeItem('token')        
        localStorage.removeItem('userInfo')      
        router.push('/auth/login')   
      } catch (error) {        
      }
    }
  }).catch(err => {
    ElMessage.error('退出登录失败')
  })
}
</script>

<style scoped lang="scss">
// 全局布局：解决导航栏/主内容区/footer 布局问题
.frontend-layout {
  // 核心：撑满视口高度 + 垂直布局，让 footer 固定底部
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #fff;

  // 导航栏外层容器：视觉区分导航栏和主内容区
  .navbar-wrapper {
    border-bottom: 1px solid #f0f0f0;
    background: #fff;
  }

  // 导航栏内容容器：固定高度 + 水平居中
  .navbar-container {
    max-width: 1200px;
    height: 80px; // 固定导航栏高度，避免塌陷
    margin: 0 auto;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    // 品牌区：logo + 名称
    .brand-section {
      display: flex;
      align-items: center;
      gap: 10px;
      .brand-name {
        margin: 0; // 清除 h1 默认 margin
        font-size: 24px;
        font-weight: 600;
        color: #333;
      }
    }

    // 导航链接区：登录/注册/退出/功能链接
    .nav-section {
      display: flex;
      align-items: center;
      gap: 20px; // 合理间距，避免溢出
      .nav-link {
        color: #4b5563;
        font-size: 16px;
        font-weight: 500;
        text-decoration: none; // 清除 router-link 下划线
        &:hover {
          color: #4A90E2;
        }
        // 注册按钮链接样式修复
        &.register-link {
          text-decoration: none;
        }
      }
      // 退出按钮样式优化
      .logout-btn {
        padding: 8px 16px;
        font-size: 14px;
        &:hover {
          background: #f5f5f5;
        }
      }
    }
  }

  // 主内容区：只占剩余空间，不限制宽度（让首页 banner 通栏）
  .main-content {
    flex: 1; // 自动填充导航栏和 footer 之间的空间
  }

  // 底部版权区：固定在页面最底部
  .footer-container {
    background: #1f2937;
    color: white;
    padding: 15px 0; // footer 总高度约 50px（padding+内容）
    margin-top: auto; // 关键：固定在底部
    .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 10px;
      text-align: center;
      p {
        margin: 0; // 清除 p 标签默认 margin
      }
    }
  }
}
</style>