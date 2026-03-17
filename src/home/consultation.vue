<template>
    <div class="consultation-container">
        <!-- 左侧侧边栏：包含AI信息、情绪花园、会话列表 -->
        <div class="sidebar">
            <!-- AI助手基础信息展示 -->
            <div class="ai-assistant-info">
               <div class="breathing-circle">
                <!-- 机器人图标 -->
                <el-image :src="iconUrl1" alt="机器人图标" style="width: 25px;height: 25px;"/>
               </div>
               <h3 class="assistant-name">心理AI助手</h3>
               <div class="online-status">
                  <div class="status-dot"></div>
                  <span>在线服务中</span>
               </div>
            </div>

            <!-- 情绪花园模块（静态展示） -->
            <div class="emotion-garden">
                <div class="garden-header">
                    <div class="garden-title"> 情绪花园</div>
                </div>
                <div class="emotion-info">
                    <div class="emotion-name">中性</div>
                    <div class="emotion-score">50</div>
                </div>
                <div class="warm-tips">
                    <div class="emotion-status-title">
                        <span class="status-label">今天感觉</span>
                        <span class="status-emotion">{{ currentEmotion.isNegative ? '需要关注' : '很不错' }}</span>
                    </div>
                    <div class="emotion-intensity">
                        <span class="intensity-dots">
                            <span v-for="dot in 3" :key="dot" class="dot" :class="{'active': getIntensityClass(currentEmotion.emotionScore)>=dot}">
                            </span>
                        </span>
                        <span class="intensity-text">
                            {{ getRiskText(currentEmotion.riskLevel) }}
                        </span>                        
                    </div>
                    <!-- 温暖建议卡片 -->
                    <div class="warm-suggestion" v-if="currentEmotion.suggestion">
                        <div class="suggestion-icon">💝</div>
                        <div class="suggestion-content">
                            <div class="suggestion-title">给你的小建议</div>
                            <div class="suggestion-text">
                                {{ currentEmotion.suggestion }}
                            </div>
                        </div>
                    </div>
                    <!-- 治愈行动 -->
                     <div class="healing-actions" v-if="currentEmotion.improvementSuggestions.length > 0">
                        <div class="actions-title">治愈小行动</div>
                        <div class="actions-list">
                            <div v-for="action in currentEmotion.improvementSuggestions" :key="action" class="action-item">
                                <div class=action-icon>✨</div>
                                <div class="action-text">{{ action }}</div>
                            </div>
                        </div>
                     </div>
                     <!-- 风险提示 -->
                      <div class="risk-notice" v-if="currentEmotion.isNegative && currentEmotion.riskLevel>1">
                        <div class="notice-icon">🤗</div>
                        <div class="notice-content">
                            <div class="notice-title">温馨提示：</div>
                            <div class="notice-text">{{ currentEmotion.riskDescription }}</div>
                        </div>
                      </div>

                </div>
            </div>

            <!-- 历史会话列表 -->
             <div class="session-history">
                <h4 class="session-title">会话列表</h4>
                <div class="session-list">
                    <!-- 循环渲染会话列表，key使用唯一的session.id -->
                    <div v-for="session in sessionList" :key="session.id" @click="handleSessionClick(session)" class="session-item">
                        <div class="session-info">
                            <div class="session-title">
                                <span>{{session.sessionTitle}}</span>
                                <div class="session-meta">
                                    <span class="session-time">{{ session.startedAt }}</span>
                                </div>
                                <!-- 会话最后一条消息预览 -->
                                <div class="session-preview">
                                     {{ session.lastMessageContent }}
                                </div>
                                <!-- 会话统计信息：消息数、时长 -->
                                <div class="session-stats">
                                    <span>
                                         <el-icon >
                                              <ChatRound/>
                                          </el-icon>
                                              {{ session.messageCount||0 }}
                                    </span>
                                    <span>
                                         <el-icon >
                                              <Clock/>
                                          </el-icon>
                                              {{ session.durationMinutes||0 }}分钟
                                    </span>
                                </div>
                            </div>
                            <!-- 会话删除按钮：@click.stop阻止事件冒泡 -->
                            <div class="session-actions">
                                <el-button text type="danger" size="small" @click.stop="handleDeleteSession(session.id)">
                                    <el-icon >
                                        <DeleteFilled/>
                                    </el-icon>
                                </el-button>
                            </div>
                        </div>                          
                    </div>
                </div>
             </div>
        </div>

        <!-- 右侧聊天主区域 -->
        <div class="chat-main">
            <!-- 聊天头部：AI名称 + 新建会话按钮 -->
            <div class="chat-header">
                <div class="header-left">
                    <div class="chat-avatar">
                        <el-image :src="iconUrl2" alt="点赞图标" style="width: 30px;height: 30px;"/>
                    </div>
                    <div class="chat-info">
                        <h2>心理AI助手</h2>
                        <p>您的贴心AI心理健康助手</p>
                    </div>
                </div>
                <!-- 新建会话按钮 -->
                <el-button circle @click="createNewFrontendSession" title="新建会话">
                    <el-icon class="icon">
                        <Plus/>
                    </el-icon>  
                </el-button>              
             </div>

             <!-- 聊天消息展示区域 -->
             <div class="chat-messages">
                <!-- 默认欢迎语：当消息列表为空时显示 -->
                <div class="message-item ai-message" v-if="messages.length===0">
                    <div class="message-avatar">
                        <el-image :src="iconUrl1" alt="机器人图标" style="width: 18px;height: 18px;"/>
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            <p>你好，我是宁渡AI助手，有什么我可以帮助你的吗？</p>
                        </div>
                        <div class="message-time">
                            刚刚
                        </div>
                    </div>
                </div>

                <!-- 消息列表：循环渲染所有聊天消息 -->
                 <div v-for="msg in messages" :key="msg.id" class="message-item" :class="msg.senderType === 1? 'user-message':'ai-message'">
                   <!-- 消息头像：1=用户，2=AI -->
                   <div class="message-avatar">
                        <el-image v-if="msg.senderType === 1" :src="iconUrl3" alt="用户图标" style="width: 18px;height: 18px;"/>
                        <el-image v-else :src="iconUrl1" alt="机器人图标" style="width: 18px;height: 18px;"/>
                   </div>

                   <!-- 消息内容区域 -->
                   <div class="message-content">
                    <div class="message-bubble">
                        <!-- AI正在输入的加载动画 -->
                       <div v-if="msg.senderType===2 && isAiTying && !msg.content" class="typing-indicator">
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                       </div>
                       <!-- AI错误提示消息 -->
                        <div v-else-if="msg.isError" class="error-message">
                         <p>{{msg.content}}</p>
                        </div>
                        <!-- 正常消息展示：AI消息用Markdown渲染，用户消息用普通文本 -->                         
                        <MarkdownRenderer v-else-if="msg.senderType===2 && !msg.isError" :content="msg.content" :is-ai-message="true" />
                        <p v-else-if="msg.content" v-html="formatMessageContent(msg.content)"></p>
                    </div>
                    <!-- 消息时间：AI输入中显示"正在输入中"，否则显示创建时间 -->
                    <div class="message-time">
                        {{ msg.senderType === 2 && isAiTying ? '正在输入中' : msg.createdAt }} 
                    </div>
                   </div>
                 </div>

                <!-- 消息输入区域 -->
                 <div class="chat-input">
                    <div class="input-container">
                        <!-- 消息输入框：禁用状态跟随AI输入状态 -->
                        <el-input 
                         v-model="userMessage"
                         placeholder="请输入您想要分享的内容..." 
                        type="textarea"
                        :rows="3"
                        :disabled="isAiTying"
                        @keydown="handleKeyDown"
                        class="message-input"
                         />
                         <!-- 输入框底部提示：快捷键 + 字数统计 -->
                         <div class="input-footer">
                            <span>按Enter发送,Shift+Enter换行</span>
                            <span> {{ userMessage.length }}/500</span>
                         </div>
                    </div>
                    <!-- 发送按钮：为空/超过500字/AI输入中时禁用 -->
                    <el-button :disabled="!userMessage.trim()||userMessage.length>500" type="primary" class="send-btn" @click="sendMessage">
                        <el-icon class="icon">
                           <Promotion/>
                        </el-icon>
                    </el-button>
                 </div>
             </div>
        </div>
     </div>
</template>

<script setup>
// 导入Vue核心API：响应式变量、生命周期
import { ref, onMounted } from 'vue'
// 导入API请求函数
import { startSession } from '@/api/frontend'
// 导入Element Plus图标组件
import { ChatRound, Plus, Promotion, Clock, DeleteFilled } from '@element-plus/icons-vue'
// 导入Element Plus消息提示组件
import { ElMessage } from 'element-plus'
// 导入会话相关API
import { getSessionList, deleteSession, getSessionDetail,getSessionEmotion } from '@/api/frontend'
// 导入Markdown渲染组件
import MarkdownRenderer from './MarkdownRenderer.vue'
// 导入流式请求库
import { fetchEventSource } from '@microsoft/fetch-event-source'

// ========== 静态资源路径 ==========
// 机器人图标
const iconUrl1 = new URL('@/images/images/robot-fill.png', import.meta.url).href
// 点赞图标
const iconUrl2 = new URL('@/images/images/like.png', import.meta.url).href
// 用户图标
const iconUrl3 = new URL('@/images/images/users.png', import.meta.url).href

// ========== 核心响应式数据 ==========
// 当前会话信息：包含sessionId、status(ACTIVE/TEMP)、sessionTitle
const currentSession = ref(null)
// 会话列表：存储所有历史会话
const sessionList = ref([])
// 消息列表：存储当前会话的所有消息
const messages = ref([])
// 用户输入框内容
const userMessage = ref('')
// AI是否正在输入的状态标记
const isAiTying = ref(false)
//情绪花园
const currentEmotion = ref({
    primaryEmotion: '中性', // 当前情绪
    emotionScore: 50,// 情绪描述
    isNegative: false, // 是否消极情绪
    riskLevel: 0, // 风险等级：0-正常、1-关注、2-预警、3-危机
    suggestion: '情绪状态平稳',// 建议
    improvementSuggestions:['保持正常的生活方式', '与他人沟通', '寻求专业帮助'],// 治愈行动
})
const loadSessionEmotion =(sessionId)=>{
   //确保格式正确
   const id =sessionId.toString().startsWith('session_')?sessionId: `session_${sessionId}`
   getSessionEmotion(id).then(res=>{
        console.log(res)
        currentEmotion.value = res
    
   })
}
const getIntensityClass=(score)=>{
    if(score>=61){
        return 3
    }else if(score>=31){
        return 2
    }else{
        return 1
    }
}
const getRiskText=(level)=>{
   switch(level){
    case 0:
        return '正常'
    case 1:
        return '关注'
    case 2:
        return '预警'
    case 3:
        return '危机'
    default:
        return '正常'
   }
}
// ========== 会话管理函数 ==========
/**
 * 新建临时会话（未发送消息前的初始状态）
 * 创建临时sessionId，清空消息列表
 */
const createNewFrontendSession = () => {
    const newSession = {
        sessionId: `temp_${Date.now()}`, // 临时ID：时间戳
        status: 'TEMP', // 临时状态：未创建正式会话
        sessionTitle: '新对话' // 默认标题
    }
    currentSession.value = newSession
    messages.value = [] // 清空消息列表
}

/**
 * 键盘事件处理：Enter发送消息，Shift+Enter换行
 * @param {KeyboardEvent} e - 键盘事件对象
 */
const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault() // 阻止默认换行行为
        sendMessage() // 触发发送消息
    }
}

/**
 * 发送用户消息的核心逻辑
 * 1. 临时会话（TEMP）：先创建正式会话再发送
 * 2. 正式会话（ACTIVE）：直接发送消息
 */
const sendMessage = () => {
    // 去除首尾空格，空消息不发送
    const inputMsg = userMessage.value.trim()
    if (!inputMsg) return
    
    // AI正在输入时，提示用户等待
    if (isAiTying.value) {
        ElMessage.error('AI助手正在输入中，请稍后再发送')
        return
    }

    // 临时会话：先创建正式会话
    if (currentSession.value?.status === 'TEMP') {
        startNewSession(inputMsg)
    } else {
        // 正式会话：直接添加用户消息到列表
        messages.value.push({
            id: `user_${Date.now()}`, // 消息唯一ID
            senderType: 1, // 1=用户消息
            content: inputMsg, // 消息内容
            createdAt: new Date().toISOString(), // 创建时间
            isError: false // 非错误消息
        })
        userMessage.value = '' // 清空输入框
        // 调用AI流式回复
        startAIResponse(currentSession.value.sessionId, inputMsg)
    }
}

/**
 * 创建正式会话并发送第一条消息
 * @param {string} message - 用户输入的第一条消息
 */
const startNewSession = (message) => {
    // 构建创建会话的参数
    const sessionParams = {
        initialMessage: message, // 初始消息
        sessionTitle: currentSession.value.sessionTitle === '新对话'
            ? `宁渡AI助手-${new Date().toLocaleString()}` // 新会话默认标题：时间戳
            : currentSession.value.sessionTitle // 历史会话沿用原标题
    }

    // 调用创建会话API
    startSession(sessionParams)
        .then(res => {
            // 更新当前会话为正式会话
            const sessionData = {
                sessionId: res.sessionId, // 后端返回的正式sessionId
                status: res.status || 'ACTIVE', // 标记为活跃状态
                sessionTitle: sessionParams.sessionTitle // 会话标题
            }
            Object.assign(currentSession.value, sessionData)

            // 添加用户消息到列表
            messages.value.push({
                id: `user_${Date.now()}`,
                senderType: 1,
                content: message,
                createdAt: new Date().toISOString(),
                isError: false
            })
            userMessage.value = '' // 清空输入框

            getSessionPage() // 刷新会话列表
            startAIResponse(sessionData.sessionId, message) // 调用AI回复
        })
        .catch(err => {
            // 创建会话失败提示
            ElMessage.error('创建会话失败：' + err.message)
        })
}

// ========== AI流式回复核心逻辑 ==========
/**
 * AI流式回复处理：通过SSE(Server-Sent Events)实现实时消息推送
 * @param {string} sessionId - 会话ID
 * @param {string} userMessage - 用户发送的消息
 */
const startAIResponse = (sessionId, userMessage) => {
    // 防止重复调用
    if (isAiTying.value) {
        ElMessage.error('AI助手正在输入中，请稍后再发送')
        return
    }

    isAiTying.value = true // 标记AI开始输入
    // 生成AI消息唯一ID
    const aiMsgId = `ai_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
    // 添加空的AI消息到列表（用于展示加载动画）
    messages.value.push({
        id: aiMsgId,
        senderType: 2, // 2=AI消息
        content: '', // 初始为空
        createdAt: new Date().toISOString(),
        isError: false
    })

    // 创建控制器：用于取消请求
    const ctrl = new AbortController()
    // 发起流式请求
    fetchEventSource('/api/psychological-chat/stream', {
        method: 'POST', // POST请求
        headers: {
            'Content-Type': 'application/json', // JSON格式
            'token': localStorage.getItem('token') || '', // 登录令牌
            'Accept': 'text/event-stream' // 接收流式数据
        },
        body: JSON.stringify({ sessionId, userMessage }), // 请求参数
        signal: ctrl.signal, // 取消信号
        /**
         * 连接打开时的处理
         * @param {Response} response - 响应对象
         */
        onopen: (response) => {
            // 非200状态码：连接失败
            if (response.status !== 200) {
                handleError('AI服务连接失败：' + response.status, ctrl)
                return
            }
            // 非流式数据：格式错误
            if (response.headers.get('Content-Type') !== 'text/event-stream') {
                handleError('服务器返回非流式数据', ctrl)
            }
        },
        /**
         * 接收消息时的处理（核心）
         * @param {MessageEvent} event - 消息事件
         */
        onmessage: (event) => {
            const rawData = event.data.trim()
            if (!rawData) return // 空数据忽略

            // 找到当前AI消息对象
            const lastAiMsg = messages.value.find(msg => msg.id === aiMsgId)
            if (!lastAiMsg) return

            // 处理后端返回的error事件
            if (event.event === 'error') {
                try {
                    const errPayload = JSON.parse(rawData)
                    console.error('AI服务错误：', errPayload)
                    lastAiMsg.content = errPayload.msg || '对话服务异常，请稍后重试'
                    lastAiMsg.isError = true // 标记为错误消息
                } catch (e) {
                    console.error( e)
                    lastAiMsg.content = '对话服务异常，请稍后重试'
                    lastAiMsg.isError = true
                }
                isAiTying.value = false // 重置AI状态
                ctrl.abort() // 取消请求
                return
            }

            // 处理后端返回的done事件（回复完成）
            if (event.event === 'done' || rawData === '[DONE]') {
                // 兜底：如果AI无内容返回
                if (lastAiMsg.content === '') {
                    lastAiMsg.content = 'AI暂无回复，请重新发送'
                }
                isAiTying.value = false
                ctrl.abort()
                loadSessionEmotion(currentSession.value.sessionId) // 加载会话情感
                return
            }

            // 解析正常的流式消息
            try {
                const payload = JSON.parse(rawData)
                // 兼容两种数据格式：直接content / data.content
                if (payload.content !== undefined && payload.content !== null) {
                    lastAiMsg.content += payload.content // 拼接消息内容
                } else if (payload.data?.content) {
                    lastAiMsg.content += payload.data.content
                }
            } catch (e) {
                // 解析失败：统一错误处理
                handleError('AI回复解析失败：' + e.message, ctrl)
            }
        },
        /**
         * 请求错误处理
         * @param {Error} err - 错误对象
         */
        onerror: (err) => {
            handleError('AI服务异常：' + (err.message || '未知错误'), ctrl)
            ctrl.abort() // 取消请求
            isAiTying.value = false // 重置状态
        },
        /**
         * 请求关闭处理（无论成功/失败）
         */
        onclose: () => {
            loadSessionEmotion(currentSession.value.sessionId) // 加载会话情感
            isAiTying.value = false // 重置AI状态
            const lastAiMsg = messages.value.find(msg => msg.id === aiMsgId)
            // 兜底：如果AI消息为空且连接关闭
            if (lastAiMsg && lastAiMsg.content === '') {
                lastAiMsg.content = '对话已中断，请重新发送消息'
                lastAiMsg.isError = true
            }
        }
    })
}

/**
 * 统一错误处理函数
 * @param {string} errorMsg - 错误提示信息
 * @param {AbortController} ctrl - 取消控制器
 */
const handleError = (errorMsg, ctrl) => {
    isAiTying.value = false // 重置AI状态
    if (ctrl) ctrl.abort() // 取消请求
    
    // 更新最后一条AI消息为错误消息
    const lastMsg = messages.value[messages.value.length - 1]
    if (lastMsg && lastMsg.senderType === 2) {
        lastMsg.content = errorMsg || 'AI回复失败，请重试'
        lastMsg.isError = true
    }
    // 全局错误提示
    ElMessage.error(errorMsg || 'AI回复失败，请重试')
}


/**
 * 获取会话列表：分页获取历史会话
 */
const getSessionPage = () => {
    getSessionList({ pageNum: 1, pageSize: 10 }) // 第一页，每页10条
        .then(res => {
            sessionList.value = res.records || [] // 存储会话列表
        })
        .catch(err => {
            ElMessage.error('获取会话列表失败：' + err.message)
        })
}

/**
 * 切换历史会话
 * @param {Object} session - 选中的会话对象
 */
const handleSessionClick = (session) => {
    messages.value = [] // 清空当前消息列表
    // 更新当前会话为选中的历史会话
    loadSessionEmotion(session.id)// 加载会话情感
    currentSession.value = {
        sessionId: 'session_' + session.id, // 使用历史会话的ID
        status: 'ACTIVE', // 标记为活跃状态
        sessionTitle: session.sessionTitle // 沿用历史会话标题
    }
    

    // 加载历史会话的消息
    getSessionDetail(session.id)
        .then(res => {
            if (res && Array.isArray(res)) {
                // 标准化消息格式：兼容不同的后端返回字段
                messages.value = res.map(msg => {
                    
                    return {
                        id: msg.id || `msg_${Date.now()}_${Math.random().toString(36).slice(2,9)}`, // 唯一ID
                        senderType: msg.senderType || msg.sender || (msg.isUser ? 1 : 2), // 消息发送方
                        content: msg.content || msg.message || msg.reply || msg.text || '', // 消息内容
                        createdAt: msg.createdAt || msg.createAt || msg.time || new Date().toISOString(), // 创建时间
                        isError: msg.isError || false ,// 是否为错误消息
                        
                    }
                })
            }
        })
        .catch(err => {
            ElMessage.error('加载历史会话失败：' + err.message)
            messages.value = [] // 清空消息列表
        })
}

/**
 * 删除历史会话
 * @param {string} sessionId - 要删除的会话ID
 */
const handleDeleteSession = (sessionId) => {
    deleteSession(sessionId)
        .then(res => {
            ElMessage.success('会话删除成功')
            getSessionPage() // 刷新会话列表
            // 如果删除的是当前会话，新建临时会话
            if (currentSession.value?.sessionId === sessionId) {
                createNewFrontendSession()
            }
        })
        .catch(err => {
            ElMessage.error('删除会话失败：' + err.message)
        })
}

// ========== 工具函数 ==========
/**
 * 消息内容格式化：将换行符(\n)转换为HTML的<br>标签
 * @param {string} content - 原始消息内容
 * @returns {string} 格式化后的内容
 */
const formatMessageContent = (content) => {
    return content ? content.replace(/\n/g, '<br>') : ''
}

// ========== 初始化 ==========
/**
 * 组件挂载完成后执行：加载会话列表 + 创建初始临时会话
 */
onMounted(() => {
    getSessionPage() // 加载历史会话列表
    createNewFrontendSession() // 创建初始临时会话
})
</script>
<style scoped lang="scss">
   .consultation-container {
    margin: 0 auto;
    width: 1200px;
    display: flex;
    gap: 20px;
    padding: 20px;
    .sidebar {
        width: 320px;
        .ai-assistant-info {
            margin-bottom: 20px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 8px 32px rgba(251, 146, 60, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04);
            border: 1px solid rgba(251, 146, 60, 0.08);
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            .breathing-circle {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 12px;
                animation: breathing 4s ease-in-out infinite;
                box-shadow: 0 6px 24px rgba(251, 146, 60, 0.25);
                position: relative;
            }
            .assistant-name {
                font-size: 16px;
                font-weight: 700;
                background: linear-gradient(135deg, #fb923c, #f59e0b);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-align: center;
                background-clip: text;
                margin: 0 0 12px;
            }
            .online-status {
                display: flex;
                align-items: center;
                justify-content: center;
                color: #059669;
                font-size: 12px;
                font-weight: 600;
                .status-dot {
                    width: 8px;
                    height: 8px;
                    background: #059669;
                    border-radius: 50%;
                    margin-right: 8px;
                    animation: pulse 2s infinite;
                    box-shadow: 0 0 8px rgba(5, 150, 105, 0.4);
                }
            }
        }
        .session-history {
            background: white;
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
            margin-bottom: 20px;
            min-height: 250px;
            display: flex;
            flex-direction: column;
            .section-title {
                font-size: 16px;
                font-weight: 600;
                color: #333;
                margin: 0 0 16px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                
            }
            .session-list {
                overflow-y: auto;
                max-height: 200px;
                scrollbar-width: thin;
                scrollbar-color: rgba(64, 150, 255, 0.3) transparent;
                .session-item {
                    position: relative;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    padding: 12px;
                    margin-bottom: 8px;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                    &:hover {
                        background: #f8f9ff;
                        border-color: #e6f0ff;
                    }
                    &.active {
                        background: #e6f0ff;
                        border-color: #4096ff;
                    }
                    .session-info {
                        flex: 1;
                        .session-title {
                            font-weight: 500;
                            font-size: 14px;
                            color: #333;
                            margin-bottom: 4px;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            .session-meta {
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                margin-bottom: 6px;
                                .session-time {
                                    font-size: 12px;
                                    color: #999;
                                }
                            }
                            .session-preview {
                                width: 200px;
                                font-size: 12px;
                                color: #666;
                                margin-bottom: 6px;
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }
                            .session-stats {
                                display: flex;
                                align-items: center;
                                gap: 12px;
                                span {
                                    font-size: 12px;
                                    color: #999;
                                    display: flex;
                                    align-items: center;
                                    gap: 4px;
                                }
                            }
                        }
                        .session-actions {
                            position: absolute;
                            top: 10px;
                            right: 12px;
                        }
                    }
                }
                .no-sessions-text {
                    text-align: center;
                    font-size: 14px;
                    color: #999;
                }
            }
        }
        .emotion-garden {
            background: linear-gradient(135deg, #fef9e7 0%, #fcf4e6 50%, #f6f0e8 100%);
            border-radius: 20px;
            padding: 16px;
            margin-bottom: 20px;
            box-shadow: 0 8px 32px rgba(252, 244, 230, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.2);
            position: relative;
            overflow: hidden;
            min-height: 300px;
            
            .garden-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 20px;
                position: relative;
                z-index: 2;
                .garden-title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 16px;
                    font-weight: 600;
                    color: #8b4513;
                }
            }
            .emotion-info {
                margin: 0 auto;
                width: 80px;
                height: 80px;
                border-radius: 50%;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                z-index: 10;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.8);
                background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
                color: #fff;
                .emotion-name {
                    font-size: 15px;
                    font-weight: 600;
                    line-height: 1;
                    margin-bottom: 2px;
                }
                .emotion-score {
                    font-size: 14px;
                    font-weight: 700;
                    opacity: 0.9;
                }
            }
            .warm-tips {
                text-align: center;
                margin-bottom: 16px;
                .emotion-status-text {
                    margin-bottom: 12px;
                    .status-label {
                        font-size: 14px;
                        color: #8b7355;
                        margin-right: 8px;
                    }
                    .status-emotion {
                        font-size: 16px;
                        font-weight: 600;
                        padding: 4px 12px;
                        border-radius: 16px;
                        display: inline-block;
                    }
                }
                .emotion-intensity {
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    .intensity-dots {
                        display: flex;
                        gap: 4px;
                        .dot {
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                            background: #e0e0e0;
                            transition: all 0.3s ease;
                            &.active {
                                background: linear-gradient(135deg, #ff9a9e, #fecfef);
                                transform: scale(1.2);
                                box-shadow: 0 2px 8px rgba(255, 154, 158, 0.4);
                            }
                        }
                    }
                    .intensity-text {
                        font-size: 12px;
                        color: #8b7355;
                        font-weight: 500;
                    }
                }
                .warm-suggestion {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.8));
                    border-radius: 16px;
                    padding: 12px;
                    margin-bottom: 16px;
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.6);
                    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
                    .suggestion-icon {
                        font-size: 20px;
                        flex-shrink: 0;
                        margin-top: 2px;
                    }
                    .suggestion-content {
                        text-align: left;
                        flex: 1;
                        .suggestion-title {
                            font-size: 14px;
                            font-weight: 600;
                            color: #8b7355;
                            margin-bottom: 6px;
                        }
                        .suggestion-text {
                            font-size: 13px;
                            color: #6b5b47;
                            line-height: 1.5;
                        }
                    }
                }
                .healing-actions {
                    margin-bottom: 16px;
                    .actions-title {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        font-size: 14px;
                        font-weight: 600;
                        color: #8b7355;
                        margin-bottom: 16px;
                    }
                    .actions-list {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        .action-item {
                            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
                            border-radius: 12px;
                            padding: 12px;
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            border: 1px solid rgba(255, 255, 255, 0.5);
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
                            text-align: left;
                            .action-icon {
                                font-size: 14px;
                                color: #ffd700;
                                flex-shrink: 0;
                            }
                            .action-text {
                                font-size: 12px;
                                color: #6b5b47;
                                line-height: 1.4;
                                flex: 1;
                            }
                        }
                    }
                }
                .risk-notice {
                    background: linear-gradient(135deg, #fff9e6, #ffeaa7);
                    border-radius: 16px;
                    padding: 16px;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    border: 1px solid rgba(255, 234, 167, 0.6);
                    box-shadow: 0 6px 20px rgba(255, 234, 167, 0.3);
                    .notice-icon {
                        font-size: 20px;
                        flex-shrink: 0;
                        margin-top: 2px;
                    }
                    .notice-content {
                        flex: 1;
                        .notice-title {
                            font-size: 14px;
                            font-weight: 600;
                            color: #d4840f;
                            margin-bottom: 6px;
                        }
                        .notice-text {
                            font-size: 13px;
                            color: #b8740c;
                            line-height: 1.5;
                        }
                    }
                }
            }
        }
    }
    .chat-main {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 252, 250, 0.98) 100%);
        border-radius: 20px;
        box-shadow: 0 12px 40px rgba(251, 146, 60, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04);
        border: 1px solid rgba(251, 146, 60, 0.1);
        backdrop-filter: blur(10px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        flex: 1;
        .chat-header {
            background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
            color: white;
            padding: 20px 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: relative;
            flex-shrink: 0;
            .header-left {
                display: flex;
                align-items: center;
                .chat-avatar {
                    width: 48px;
                    height: 48px;
                    background: rgba(255, 255, 255, 0.25);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    position: relative;
                    z-index: 1;
                }
                .chat-info {
                    h2 {
                        font-size: 20px;
                        font-weight: 700;
                        margin-bottom: 4px;
                    }
                    p {
                        font-size: 14px;
                    }
                }
            }
        }
        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 252, 248, 0.05) 100%);
            min-height: 0;
            max-height: calc(100vh - 200px);
            scrollbar-width: thin;
            scrollbar-color: rgba(251, 146, 60, 0.3) transparent;
            .message-item {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                .message-avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    color: white;
                    flex-shrink: 0;
                }
                &.ai-message {
                    .message-avatar {
                        background: linear-gradient(135deg, #fb923c, #f59e0b);
                        box-shadow: 0 4px 12px rgba(251, 146, 60, 0.3);
                    }
                }
                &.user-message {
                    .message-avatar {
                        background: linear-gradient(135deg, #6b7280, #4b5563);
                        box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
                    }
                }
                .message-content {
                    max-width: 70%;
                    .message-bubble {
                        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
                        border-radius: 16px;
                        padding: 12px 16px;
                        position: relative;
                        animation: fadeInUp 0.4s ease-out;
                        border: 1px solid rgba(251, 146, 60, 0.1);
                        box-shadow: 0 4px 16px rgba(251, 146, 60, 0.05);
                        .typing-indicator {
                            display: flex;
                            gap: 4px;
                            padding: 8px 0;
                            .typing-dot {
                                width: 8px;
                                height: 8px;
                                background: #ccc;
                                border-radius: 50%;
                                animation: typing 1.5s ease-in-out infinite;
                                &:nth-child(2) {
                                    animation-delay: 0.2s;
                                }
                                &:nth-child(3) {
                                    animation-delay: 0.4s;
                                }   
                            }
                        }
                        /* 错误消息样式 */
                        .error-message {
                            background: linear-gradient(135deg, #FEF2F2 0%, #FECACA 100%);
                            border: 1px solid #F87171;
                            border-radius: 12px;
                            padding: 12px 16px;
                            color: #991B1B;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        }
                    }
                    .message-time {
                        font-size: 12px;
                        color: #999;
                        margin-top: 4px;
                    }
                }
            }
        }
        .chat-input {
            border-top: 1px solid rgba(251, 146, 60, 0.1);
            padding: 20px 24px;
            display: flex;
            gap: 12px;
            align-items: flex-end;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 252, 248, 0.7) 100%);
            backdrop-filter: blur(10px);
            flex-shrink: 0;
            .input-container {
                flex: 1;
            }
            .input-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 12px;
                color: #78716c;
                font-weight: 500;
            }
            .send-btn {
                height: 60px;
                width: 60px;
                border-radius: 16px;
                background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%) !important;
                border: none !important;
                box-shadow: 0 6px 20px rgba(251, 146, 60, 0.25);
                transition: all 0.3s ease;
            }

        }

    }
}

</style>
