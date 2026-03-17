<template>
    <div class="knowledge-container">
        <div class="header-section">
           <div class="header-content">
                <el-image :src="iconUrl1" style="width: 60px; height: 60px;"  />
                <h1>心理健康知识库</h1>
            </div>
        </div>
        <div class="content">
            <div class="recommend-section">
               <div class="section-title">推荐阅读</div>
               <div class="recommend-list">
                <!-- 修复：推荐项结构 -->
                <div class="recommend-item" v-for="item in recommendList" :key="item.id" @click="goToArticle(item.id)">
                    <!-- 修复：h4 → div，避免默认margin和块级溢出 -->
                    <div class="recommend-title">{{item.title}}</div>
                    <p class="read-count">
                       <el-icon >
                           <Histogram />
                       </el-icon>
                       阅读量 {{item.readCount}}
                    </p>
                </div>
               </div>
            </div>
            <div class="article-list">
                <div v-for="item in articleList" :key="item.id" class="article-item" @click="goToArticle(item.id)">
                    <el-image :src="getImage(item.coverImage)" style="width: 240px; height: 150px;"  />
                    <div class="info">
                        <div class="title">
                            <h3>{{item.title}}</h3>
                            <el-tag plain type="primary">{{item.categoryName}}</el-tag>
                        </div>
                        <div class="info-row">
                            <div class="flex-box">
                                <el-icon >
                                    <Avatar />
                                </el-icon>
                                <span>{{item.authorName}}</span>
                            </div>
                             <div class="flex-box">
                                <el-icon >
                                    <List />
                                </el-icon>
                                <span>{{dayjs(item.updatedAt).format('YYYY-MM-DD')}}</span>
                             </div>                             
                        </div>
                        <div class="info-row">
                            <div class="flex-box">
                                <el-icon >
                                    <Platform />
                                </el-icon>
                                <span>观看人数：{{item.readCount}}</span>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
         </div>
         <div class="pagination-container">
            <el-pagination
                style="margin-top: 25px;"
                :page-size="pagination.size"
                :total="pagination.total"
                layout=" prev, pager, next"
                @change="handleChange"
            />
         </div>
    </div>
</template>
<script setup>
import {ref,onMounted,reactive} from 'vue'
import {ElMessage,dayjs} from 'element-plus'
import {Histogram,Avatar,List,Platform} from '@element-plus/icons-vue'
import {getKnowledgeList} from '@/api/frontend'
import {useRouter} from 'vue-router'
const router = useRouter()
const iconUrl1 = new URL('@/images/images/book.png', import.meta.url).href

const recommendList = ref([])
//右侧列表数据
const pagination = reactive({
    currentPage:1,
    size:10,
    total:0
})
//右侧列表
const articleList = ref([])
//获取列表方法
const getPageList=()=>{
  const params = {
    sortField:'publishedAt',
    sortDirection:'desc',
    ...pagination,
    
  }
  getKnowledgeList(params).then(res=>{
        pagination.total = res.total
        articleList.value = res.records
        
    })
}
const getImage=(url)=>{
    return url? 'http://159.75.169.224:1235'+url:'https://file.itndedu.com/psychology_ai.png'
}
//分页切换
const handleChange=(page)=>{
    pagination.currentPage = page
    getPageList()
}
//跳转文章详情
const goToArticle=(id)=>{
    router.push(`/knowledge/articleDetail/${id}`)
}
onMounted(()=>{
    const params = {
        sortField:'readCount',
        sortDirection:'desc',
        currentPage:1,
        size:5
    }
    getPageList()

    getKnowledgeList(params).then(res=>{
       
            recommendList.value = res.records
        
        
    })
})
</script>
<style scoped lang="scss">
.knowledge-container {
    background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
    .flex-box {
        display: flex;
        align-items: center;
        span {
            margin-left: 10px;
        }
    }
    .header-section {
        background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
        color: white;
        padding: 48px;
        .header-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
    }
    .content {
        display: flex;
        gap: 20px;
        margin: 0 auto;
        width: 1200px;
        padding: 20px;
        .recommend-section {
            width: 280px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
            padding: 15px;
            height: 400px;
            overflow-y: auto; // 修复：超出高度时滚动
            .section-title {
                font-size: 12px;
                font-weight: 600;
                color: #374151;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 5px;
            }
            .recommend-list {
                display: flex;
                flex-direction: column;
                gap: 15px; // 修复：统一间距
                .recommend-item {
                    border-left: 4px solid #f59e0b;
                    padding-left: 12px;
                    cursor: pointer;
                    // 修复：标题文字截断
                    .recommend-title {
                        font-size: 18px;
                        font-weight: 600;
                        color: #111;
                        // 单行截断
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        max-width: 240px; // 限制宽度
                    }
                    .read-count {
                        margin-top: 8px;
                        font-size: 12px;
                        color: #6b7280;
                        display: flex;
                        align-items: center;
                        gap: 8px;
                    }
                }
            }
        }
        .article-list {
            flex: 1;
            .article-item {
                background: white;
                border-radius: 12px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
                padding: 15px;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                .info {
                    margin-left: 20px;
                    flex: 1;
                    .title {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        h3 {
                            margin: 0;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            white-space: nowrap;
                            max-width: 400px;
                        }
                    }
                    .info-row {
                        margin-top: 10px;
                    }
                }
            }
        }
    }
    .pagination-container {
        display: flex;
        justify-content: center;
        padding-bottom: 30px;
    }
}
</style>