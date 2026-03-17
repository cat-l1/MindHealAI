<template>
<el-dialog
  :title="props.isEdit?'编辑文章':'新增文章'"
  v-model="dialogVisible"
  width="80%"
  @close="handleClose"
>
<el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
    <el-form-item label="文章标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable></el-input>
    </el-form-item>
    <el-form-item label="所属分类" prop="categoryId">
        <el-select v-model="formData.categoryId" placeholder="请选择分类">
            <el-option v-for="item in props.categories" :key="item.label" :label="item.label" :value="item.value"></el-option>
        </el-select>

    </el-form-item>
    <el-form-item label="文章摘要" prop="summary">
        <el-input type="textarea" v-model="formData.summary" placeholder="请输入文章摘要（可选）" maxlength="1000" show-word-limit clearable :rows="4"></el-input>
    </el-form-item>
    <el-form-item label="标签" prop="tags">
        <el-select v-model="formData.tags" placeholder="请输入文章标签（逗号分隔）" multiple filterable allow-create style="width: 100%;">
            <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag"></el-option>
        </el-select>
    </el-form-item>
    <el-form-item label="封面图片">
       <div class="cover-upload">
        <el-upload
            class="avatar-uploader"
            action="#"
            :before-upload="beforeUpload"
            :http-request="handelUploadRequest"
            :show-file-list="false"
            accept="image/*"
        >
            <div v-if="!imgUrl" class="cover-placeholder">
              <p>点击上传封面图片</p>
            </div>
            <img v-else :src="imgUrl" class="cover-image" alt="封面图片">
        </el-upload>
        <div v-if="imgUrl" class="cover-remove">
           <el-button type="danger" size="mini" @click="handleRemove">移除封面</el-button>
        </div>
       </div>
    </el-form-item>

    <el-form-item label="文章内容" prop="content">
        <RichTextEditor 
        placeholder="请输入文章内容，支持富文本格式\n\n可以使用加粗、斜体、列表、标题等格式来丰富文章内容"
        :maxCharCount="5000"
        @change="handleContentChange"
        @created="handleEditorCreated"
        min-height="400px"
    />
    </el-form-item>
</el-form>
<div v-if="btnPreview">
    <h3>内容预览</h3>
    <div v-html="formData.content"></div>
</div>
<template #footer>
    <el-button  @click="btnPreview=!btnPreview">{{btnPreview?'隐藏预览':'预览效果'}}</el-button>
    <el-button @click="handleClose">取消</el-button>
    <el-button type="primary" @click="handleSubmit" :loading="loading">{{ props.isEdit?'更新文章':'创建文章' }}</el-button>
</template>

</el-dialog>
</template>
<script setup>

import { ElMessage } from 'element-plus'
import { computed, reactive,ref,nextTick,watch} from 'vue'
import { uploadFile,createArticle,updateArticle } from '@/api/admin'
import { fileBaseURL } from '@/config/index'
import RichTextEditor from '@/components/admit/main/RichTextEditor.vue'



const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
    },
    article: {
        type: Object,
        default: null
    },
    isEdit: {
        type: Boolean,
        default: false
    }
})


const dialogVisible = computed({
    get(){
        return props.modelValue
    },
    set(val){
        emit('update:modelValue',val)
    }
})
const isEdit=computed(()=>{
     !!props.article?.id
})
//监听编辑数据变化，将编辑数据填充到表单中
watch(()=>props.article,(newVal)=>{
    if(newVal){
        nextTick(()=>{
           Object.assign(formData,newVal)
        businessId.value=newVal.id
        imgUrl.value=fileBaseURL+newVal.coverImage
        })
        
    }
})
//定义editorRef

const emit = defineEmits(['update:modelValue','success'])
const handleClose = () => {
    //重置表单数据
    formRef.value.resetFields()
    //重置封面图片
    if(editorInstance.value){
        editorInstance.value.clear()
    }
    
    formData.tagArray=[]
    
    businessId.value=null
    handleRemove()
    emit('update:modelValue',false)
}
const formData = reactive({
    "title": "",
    "content": "",
    "coverImage": "",
    "categoryId": 1,
    "summary": "",
    "tags": "",
    "id": ""
})
const rules = reactive({
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' }
    ],
    categoryId: [
        { required: true, message: '请选择分类', trigger: 'change' }
    ],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        { max: 5000, message: '文章内容最多5000个字符', trigger: 'blur' }

    ]
})
const commonTags = ref([
   '情绪管理','焦虑','抑郁','压力','睡眠','冥想','正念',
   '放松','心里健康','自我成长','人际关系','工作压力','学习方法','生活技巧'
])
const imgUrl = ref('')
const beforeUpload = (file) => {
    const isLt5m = file.size / 1024 / 1024 < 5
   if(!file.type.startsWith('image/')){
    ElMessage.error('请上传图片文件')
    return false
   }
  
if(!isLt5m){
    ElMessage.error('上传图片大小不能超过5MB')
    return false
}
return true
}
//定义fileRes变量，用于存储上传文件的响应结果

const businessId = ref(null)
const handelUploadRequest = ({file}) => {
    //uuid生成
    businessId.value=crypto.randomUUID()
    uploadFile(file,{businessId:businessId.value}).then(fileRes => {
        // 处理上传结果
   
    //拼接完整图片地址
    imgUrl.value=fileBaseURL+fileRes.filePath
    formData.coverImage=fileRes.filePath
     })
}
//定义removeCover函数，用于移除封面图片
const handleRemove = () => {
    imgUrl.value = ''
    formData.coverImage = ''
    
}

//富文本编辑器内容改变事件处理函数
const handleContentChange = (data) => {
    formData.content=data.html
}

//富文本编辑器创建事件处理函数
const editorInstance = ref(null)
const handleEditorCreated = (editor) => {
    editorInstance.value=editor
    //编辑的情况
    if(formData.content && editor){
        nextTick(() => {
            editor.setHtml(formData.content)
        })
    }
}
const btnPreview = ref(false)
const loading = ref(false)
const formRef = ref()
 //定义isEdit变量，用于判断是否为编辑状态

const handleSubmit =() => {
   
    formRef.value.validate((valid,fields) => {
        // if(valid){
        //     loading.value=true
        // }
        // const submitData={
        //     ...formData,
        //     tags:formData.tagArray?.join(',') 
        // };
       if(!valid){
        loading.value=false
        ElMessage.error('请填写完整信息')
        return
       }loading.value=true
       const submitData={
        ...formData,
        tags:formData.tagArray?.join(',') 
       }


         delete submitData.tagArray
        if (!props.isEdit){
            submitData.id=businessId.value
            createArticle(submitData).then((res) => {
            loading.value=false
            ElMessage.success('文章创建成功')
           
            emit('success')
            handleClose()
             
        })
        }else{
            
             console.log('hkjolppp')
            updateArticle(props.article.id,submitData).then((res) => {
            loading.value=false
            ElMessage.success('文章更新000成功')
           
            emit('success')
        })
        }
       
       
    })
}

</script>
<style scoped>
.cover-placeholder{
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100px;
   border: 1px solid #cbd5e1;
    border-radius: 8px;
    color: #64748b;
    font-size: 14px;
    cursor: pointer;
}
    .cover-image{
        width: 150px;
      
        border-radius: 3px;
    }
</style>
