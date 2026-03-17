<template>
  <el-form ref="ruleFormRef" :model="formData">
    <el-row :gutter="24">
  <template  v-for="item in formItemAttrs" :key="item.prop">
<el-col v-bind="item.col">

   <el-form-item :label="item.label" :prop="item.prop">
      <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder">
      <template v-if="item.comp==='select'">
        
        <el-option v-for="opt in item.options" :key="opt.value" :label="opt.label" :value="opt.value">
        </el-option>
      </template>
      </component>
    </el-form-item>

   </el-col>
   
    </template>
    </el-row>
    <el-row>
    <el-button type="primary" @click="handleSearch">查询</el-button>
    <el-button @click="handleReset(ruleFormRef)">重置</el-button>
    </el-row>
</el-form>
</template>
<script setup lang="ts" >
import { reactive,computed } from 'vue';
const ruleFormRef = reactive({})



const props = defineProps<{
  formItem: {
    [x: string]:
    
    any;
    prop: string;
    label: string;
    comp: 'input' | 'select';
    placeholder: string;
    options?: { label: string; value: number }[];
  }[];
}>()

const formItemAttrs=computed(()=>{
  const{formItem}=props
  formItem.forEach(item=>{
(item as any).col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 4 }
  })
  return formItem
})

const isComp=(comp:string)=>{
   return{
    input:'el-input',
     select:'el-select', 
   }[comp]
}   
const emit=defineEmits(['search'])

const formData = reactive(
  props.formItem.reduce((acc, item) => {
    acc[item.prop] = ''
    return acc
  }, {} as Record<string, any>)
)

const handleSearch=()=>{
 emit('search',formData)
}
const handleReset=(formEl:any)=>{
if(!formEl) return
formEl.resetFields()
  emit('search',formData)
}
</script>
<style>
</style>