<template>
    <div class="page-head">
       <p class="page-title">{{title}}</p>
       <div class="action-btn">
           
           <slot name="buttons"></slot>
       </div>
    </div>
</template>
<script setup lang="ts">
defineProps({
    title: {
        type: String,
        default: '数据处理'
    }
})
</script>
<style scoped lang="scss">
.page-head{
    display: flex;
    justify-content: space-between;
    align-items: center;
   margin-top: -17px;
}
.page-title{
    font-size: 20px;
    color: #2d3748;
}
.action-btn{
    margin-right: 20px;
    padding: 12px 8px;
}
</style>
