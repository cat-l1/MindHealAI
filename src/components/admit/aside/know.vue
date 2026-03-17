<template>
    <div>
    <page-head title="知识文章">
        <template #buttons>
            <el-button @click="handleEdit({})" type="primary">新增</el-button>
        </template>
    </page-head>
    <tableSearch :formItem="formItem" @search="handleSearch">

    </tableSearch>
    <el-table :data="tableData" style="width: 100%;margin-top: 25px;">
        <el-table-column label="文章标题" fixed="left" width="150" >
        <template #default="scope">
          <div style="display: flex;align-items: center;">
            <el-icon><timer/></el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
    </el-table-column>
    <el-table-column label='分类' width="150" >
        <template #default="scope">
          <div style="display: flex;align-items: center;">
            <el-icon><timer/></el-icon>
            <span>{{ categoryMap[scope.row.categoryId] }}</span>
          </div>
        </template>
    </el-table-column>
    <el-table-column prop="authorName" label="作者" width="150" />
    <!-- 阅读量 -->
    <el-table-column prop="readCount" label="阅读量" width="150" />
    <!-- 发布时间 -->
    <el-table-column prop="createdAt" label="发布时间" width="200" />
  <!-- 操作 -->
    <el-table-column label="操作" width="260" fixed="right" >
        <template #default="scope">
          
            <el-button text type="primary" @click="handleEdit(scope.row)" >编辑</el-button>
            <el-button @click="handlePublish(scope.row)" v-if="scope.row.status===0 || scope.row.status===2" text type="success"  >发布</el-button>
            
            <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status===1" text type="warning"  >下线</el-button>
        
          <el-button @click="handleDelete(scope.row)" text type="danger"  >删除</el-button>
        </template>
    </el-table-column>
       
    </el-table>
   <el-pagination
        
        
        :page-size="pagination.size"
        
        layout="prev, pager, next"
        :total="pagination.total"
        @change="handleChange"
       
      />
     <ArticleDialog :isEdit="isEdit" :article="currentArticle" v-model:modelValue="dialogVisible" :categories="categories" @success="handleSuccess" />


</div>
</template>
<script setup >
import { ref, reactive, onMounted } from 'vue';
import pageHead from '../main/pageHead.vue'
import tableSearch from '../main/tableSearch.vue';
import { categoryTree,articlePage,getArticleDetail,changeArticleStatus,deleteArticle} from '@/api/admin';
import { Timer } from '@element-plus/icons-vue'
import ArticleDialog from '../main/ArticleDialog.vue'
import {ElMessageBox,ElMessage} from 'element-plus'
//定义data
const data=ref([])
//新增和编辑文章弹窗
const currentArticle=ref(null)
const dialogVisible=ref(false)
const handleSuccess=()=>{
    //刷新文章列表
    dialogVisible.value=false
    handleSearch()
}
//编辑
const isEdit=ref(false)
const handleEdit=(row)=>{
   if(!row.id){
    //新增
    isEdit.value=false
    currentArticle.value=null
    dialogVisible.value=true
    



   }else{
getArticleDetail(row.id).then(res=>{
    isEdit.value=true
    currentArticle.value=res
    dialogVisible.value=true
    
   }
   
  )
}}


//发布
const handlePublish=(row)=>{
   ElMessageBox.confirm(`确认发布文章${row.title}吗？`, '提示', {
    confirmButtonText: '确定发布',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    changeArticleStatus(row.id,{status:'1'}).then(res => {
        ElMessage.success('发布成功')
        handleSearch()
    })
  
  })
}
//下线
const handleUnpublish=(row)=>{
    ElMessageBox.confirm(`确认下线文章${row.title}吗？`, '确认', {
    confirmButtonText: '确定下线',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    changeArticleStatus(row.id,{status:'2'}).then(res => {
        ElMessage.success('下线成功')
        handleSearch()
    })
  
  })
}
//删除

const handleDelete=(row)=>{
    ElMessageBox.confirm(`确认删除文章${row.title}吗？`, '确认', {
    confirmButtonText: '确认删除',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(() => {
    deleteArticle(row.id).then(res => {
        ElMessage.success('删除成功')
        handleSearch()
    })
  
  })
}



const formItem=reactive([
    {comp:'input',prop:'title',label:'文章标题',placeholder:'请输入文章标题'},
    {comp:'select',prop:'categoryId',label:'分类',placeholder:'请选择分类'},
    {comp:'select',prop:'status',label:'状态',placeholder:'请选择状态',options:[
        {label:'草稿',value:'0'},
        {label:'已发布',value:'1'},
        {label:'下线',value:'2'}
    ]}


])
//分页参数
const pagination=reactive({
   currentPage:1,
   size:10,
   total:0
})
//查询文章列表
const handleSearch= async(formData)=>{
    console.log(formData)
    const params={
        ...pagination,
        ...formData
    }
 const {records,total} = await articlePage(params)

   tableData.value=records
    
   
    

}
const handleChange=(page)=>{
    pagination.currentPage=page
    handleSearch()
    
}

const categoryMap=reactive({})
const categories=ref([])
const tableData=ref([])
onMounted(async()=>{
  const data=await categoryTree()
  categories.value=data.map(item=>{
    categoryMap[item.id]=item.categoryName
    return {
        label:item.categoryName,
        value:item.id
    }
   
    })
   
     formItem[1].options=categories.value
     //获取文章列表
     handleSearch()
})


    

</script>
<style scoped lang="scss">

</style>