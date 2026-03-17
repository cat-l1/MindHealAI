<template>
 <div class="container">
    <div class="title">
        <div class="title-text">
            <h2>创建您的账户</h2>
           
        </div>
    </div>
    <div class="form-container">
        <el-form
        label-position="top"
        :model="formData"
        :rules="rules"
        ref="submitFormRef"
        >
        <el-form-item label="用户名" prop="username">
            <el-input v-model="formData.username" placeholder="请输入用户名" size="default"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
            <el-input v-model="formData.email" placeholder="请输入邮箱" size="default"></el-input>
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
            <el-input v-model="formData.nickname" placeholder="请输入昵称(可选)" size="default"></el-input>
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入手机号(可选)" size="default"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
            <el-input v-model="formData.password" placeholder="请输入密码" size="default" type="password" show-password></el-input>
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword" size="default">
            <el-input v-model="formData.confirmPassword" placeholder="请确认密码" size="default" type="password" show-password></el-input>
        </el-form-item>
        <el-button type="primary" size="default" class="btn" @click="submitForm(submitFormRef)">注册</el-button>
        
        </el-form>
    </div>
 </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { register } from '@/api/frontend'
const router = useRouter()
const formData = reactive({
    "username": "",
    "email": "",
    "nickname": "",
    "phone": "",
    "password": "",
    "confirmPassword": "",
    "gender": 0,
    "userType": 1
})
const rules = reactive({
    username: [
        { required: true, message: '请输入用户名', trigger: 'submit' }
    ],
    email: [
        { required: true, message: '请输入邮箱', trigger: 'submit' }
    ],
    
    
    password: [
        { required: true, message: '请输入密码', trigger: 'submit' }
    ],
    confirmPassword: [
        { required: true, message: '请确认密码', trigger: 'submit' }
    ],
    
    
})
//获取表单
const submitFormRef = ref(null)
//提交表单
const submitForm = async () => {
    
    const formEl = submitFormRef.value
    if (!formEl) { 
        
        return
    }
      
    formEl.validate(async(valid) => {
        if (!valid) {
            ElMessage.error('表单验证失败')
            return
        }
        try {
            await register(formData)
            ElMessage.success('注册成功')           
               router.push('/auth/login')
        } catch (error) {
            ElMessage.error('注册接口调用失败')
        }
        
    })

    
}

</script>
<style scoped lang="scss">
.container {
    width: 384px;
    .flex-box {
        display: flex;
        align-items: center;
    }
    .title {
        .title-text {
            text-align: center;
            h2 {
                font-size: 36px;
                margin-bottom: 10px;
            }
            p {
                font-size: 18px;
                color: #6b7280;
            }
        }
    }
    .form-container {
        margin-top: 30px;
        .btn {
            margin-top: 40px;
            width: 100%;
        }
        .footer {
            padding: 30px;
            text-align: center;
        }
    }
}
</style>