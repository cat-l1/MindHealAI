<template>
    <div class="container">
        <div class="back-home">
            <img src="../../images/backhome.png" @click="goBackHome" alt="返回首页"><span>返回首页</span>
        </div>
        <div class="title">
            <div class="title-text">
                <h2>登录您的账户</h2>
                <p>输入你的登录信息</p>
            </div>
        </div>
        <div class="form-container">
            <!-- 关键1：模板中 ref 改为 ruleFormRef（和脚本中变量名一致） -->
            <el-form ref="ruleFormRef" :model="formData" :rules="rules" label-position="top">
                <el-form-item label="用户名或邮箱" prop="username">
                    <el-input v-model="formData.username" placeholder="请输入用户名"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="formData.password" placeholder="请输入密码" type="password" show-password></el-input>
                </el-form-item>
            </el-form>
            <!-- 关键2：点击事件改为 submitForm()（无需传参，脚本内直接用 ruleFormRef） -->
            <el-button class="btn" type="primary" @click="submitForm()">登录</el-button>
            <div class="footer">
                <p>还没有账户？<router-link to="/auth/register">去注册</router-link></p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { login } from '../../api/admin'

//如需跳转页面，需引入路由（如果还没引入）
import { useRouter } from 'vue-router'
const router = useRouter()

// 表单引用（名称和模板中 ref 一致：ruleFormRef）
const ruleFormRef = ref(null); // 初始化设为 null 更规范

// 表单数据
const formData = ref({
    username: '',
    password: ''
})

// 表单校验规则
const rules = reactive({
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
    ]
})

// 提交表单函数
const submitForm = async () => {
    // 1. 检查表单引用是否有效
    if (!ruleFormRef.value) {
        ElMessage.error('表单引用不存在，请检查模板配置');
        console.warn('表单引用值：', ruleFormRef.value); // 调试用
        return;
    }

    try {
        // 2. 执行表单验证
        const valid = await ruleFormRef.value.validate();
        
        // 3. 验证通过执行登录
        if (valid) {
            // 调用登录接口，传入实际表单数据（.value）
            const data = await login(formData.value);
            
            // 4. 检查登录返回结果
            if (!data || !data.token) {
                ElMessage.error('登录失败：用户名或密码错误');
                return;
            }

            // 5. 存储登录信息
            localStorage.setItem('token', data.token);
            localStorage.setItem('userInfo', JSON.stringify(data));
            
            // 6. 登录成功提示 + 跳转（按需启用）
            ElMessage.success('登录成功，即将跳转');
            //根据用户角色跳转不同页面
            if (data.userInfo.roleType === 2) {
                router.push('/admit/data'); // 跳转到后台首页
            } else {
                router.push('/'); // 跳转到用户端首页
            }

        }
    } catch (error) {
        // 捕获验证失败/接口请求错误
        ElMessage.error('表单验证失败，请填写必填项');
        console.error('登录异常：', error);
    }
}
// 跳转首页函数
const goBackHome = () => {
    console.log('返回首页');
    router.push('/');
}
</script>

<style scoped>
/* 全局重置 */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 主容器 */
.container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 0 20px;
    /* background: linear-gradient(135deg, #e8edef 0%, #466c90 100%); */
}

/* 标题区域 */
.title {
    width: 100%;
    max-width: 420px;
    margin-bottom: 30px;
}

/* 返回首页按钮 */
.back-home {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #64748b;
    font-size: 14px;
    cursor: pointer;
    padding: 8px 12px;
    border-radius: 8px;
    transition: all 0.3s ease;
    margin-top: -80px;
    margin-bottom: 80px;
    margin-right: -470px;
    
}

.back-home:hover {
    background-color: #f1f5f9;
    color: #3b82f6;
}

.back-home > img {
    height: 20px;
    width: 20px;
    object-fit: contain;
}

.back-home > span {
    font-weight: 500;
}

/* 标题文本 */
.title-text h2 {
    text-align: center;
    font-size: 28px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 8px;
}

.title-text p {
    text-align: center;
    font-size: 16px;
    color: #64748b;
    line-height: 1.5;
}

/* 表单容器 */
.form-container {
    width: 100%;
    max-width: 420px;
    background-color: #ffffff;
    padding: 36px 32px;
    border-radius: 16px;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
    border: 1px solid #e2e8f0;
    transition: all 0.3s ease;
}

.form-container:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

/* Element UI 表单样式覆盖 */
:deep(.el-form) {
    margin-bottom: 24px;
}

:deep(.el-form-item) {
    margin-bottom: 20px;
}

:deep(.el-form-item__label) {
    font-size: 15px;
    font-weight: 600;
    color: #334155;
    padding-bottom: 8px;
}

:deep(.el-input__wrapper) {
    padding: 0 16px;
    height: 50px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    box-shadow: none;
    transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
    border-color: #94a3b8;
}

:deep(.el-input__wrapper.is-focus) {
    border-color: #3b82f6;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

:deep(.el-input__inner) {
    font-size: 15px;
    color: #1e293b;
    line-height: 50px;
    padding: 0;
}

:deep(.el-input__placeholder) {
    color: #94a3b8;
}

/* 登录按钮 */
.btn {
    width: 100%;
    height: 52px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 12px;
    background: linear-gradient(90deg, #3b82f6, #6366f1);
    border: none;
    transition: all 0.3s ease;
}

:deep(.btn:hover) {
    background: linear-gradient(90deg, #2563eb, #4f46e5);
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.2);
}

:deep(.btn:active) {
    transform: translateY(0);
}

/* 底部链接 */
.footer {
    text-align: center;
    margin-top: 20px;
}

.footer p {
    font-size: 14px;
    color: #64748b;
}

.footer a {
    color: #3b82f6;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
}

.footer a:hover {
    color: #2563eb;
    text-decoration: underline;
}

/* 响应式适配 */
@media (max-width: 480px) {
    .form-container {
        padding: 28px 24px;
    }
    
    .title-text h2 {
        font-size: 24px;
    }
    
    :deep(.el-input__wrapper) {
        height: 46px;
    }
    
    :deep(.el-input__inner) {
        line-height: 46px;
    }
    
    .btn {
        height: 48px;
    }
}
</style>