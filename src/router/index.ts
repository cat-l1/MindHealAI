import { createRouter, createWebHistory } from 'vue-router'
import Admit from '@/components/admit.vue'
import Auth from '@/components/auth.vue'
import FrontendLayout from '@/components/FrontendLayout.vue'
const backRouter = {
    path: '/admit',
    redirect: '/admit/data',
    name: 'admit',
     component: Admit,
     children: [
        {
            path: 'know',
            name: 'know',
            component: () => import('@/components/admit/aside/know.vue'),
            meta: {
                title: '知识文章'
            }
        },
        {
            path: 'mood',
            name: 'mood',
            component: () => import('@/components/admit/aside/mood.vue'),
            meta: {
                title: '情绪日志'
            }
            
           
       },
        {
            path: 'service',
            name: 'service',
        component: () => import('@/components/admit/aside/service.vue'),
        meta: {
            title: '咨询记录'   
        }
        }
        ,
        {
            path: 'data',
            name: 'data',
            component: () => import('@/components/admit/aside/data.vue'),
            meta: {
                title: '数据分析'
            }
        }
     ]
    }


const authRouter = {
    path: '/auth',
    name: 'auth',
    component: Auth,
    children: [
        
        {
            path: 'login',
            name: 'login',
            component: () => import('@/components/auth/login.vue'),
            meta: {
                title: '登录'
            }
        },
        {
            path: 'register',
            name: 'register',
            component: () => import('@/components/auth/register.vue'),
            meta: {
                title: '注册'
            }
        },
    ]

}

const frontendRouter = {
    path: '/',
    name: 'frontend',
    component: FrontendLayout,
    children: [{
        path: '',
        name: 'home',
        component: () => import('@/home/home.vue'),
        
    },{
        path: 'consultation',
        name: 'consultation',
        component: () => import('@/home/consultation.vue'),
       
    },{
        path: 'emotion-diary',
        name: 'emotionDiary',
        component: () => import('@/home/emotionDiary.vue'),
       
    },{
        path: 'knowledge',
        name: 'knowledge',
        component: () => import('@/home/knowledge.vue'),

       
    },{
        path: 'knowledge/articleDetail/:id',
        name: 'articleDetail',
        component: () => import('@/home/articleDetail.vue'),
        props: true
    }
        
        
    ]
}
const router = createRouter({
    history: createWebHistory(),
    routes: [backRouter,frontendRouter,authRouter]
})

//路由前置守卫
router.beforeEach((to, from, next) => {
    // 检查是否需要登录
    
        // 检查是否已登录
        const token = localStorage.getItem('token')
        if (token) {
            const userInfo = JSON.parse(localStorage.getItem('userInfo')||'{}')
            if(userInfo.roleType == 2){
                if(to.path.startsWith('/admit')){
                    // 如果是后台系统路由，继续导航
                    next()
                }
                else{
                    // 非后台系统路由，重定向到首页
                    next('/admit/data')
                }

            }else if(userInfo.roleType == 1){

               //用户端路由
               if(to.path.startsWith('/admit')||to.path.startsWith('/auth')){
                    // 如果是用户端路由，继续导航
                    next('/')
               }
               else{
                    // 非用户端路由，重定向到首页
                    next()
               }
            }
            
            
        } else {
            if(to.path.startsWith('/admit')){
                
                //如果是访问后台系统，重定向到登录页面
                next('/auth/login')
            }
            else{
                // 登录或注册页面，继续导航
                next()
            }
  }})
export default router