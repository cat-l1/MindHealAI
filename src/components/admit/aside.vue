<template>
    <div class="aside">
        <header v-show="!isCollapse">
            <p class="img">
                <img src="../../images/cate.png" alt="未加载成功">
            </p>
            <div class="text">
                <h3>心里健康AI助手</h3><br>
                <p>管理后台</p>
            </div>
        </header>
        <main>
            <ul>
                <li 
                    @click="dataTo" 
                    :class="{ active: activeItem === 'data' }"
                > 
                    <img src="../../images/shujufenxi.png" alt="">
                    <span class="men-text">数据分析</span>
                </li>
                <li 
                    @click="knowTo"
                    :class="{ active: activeItem === 'know' }"
                >
                    <img src="../../images/zhishiwenzhang.png" alt="">
                    <span class="men-text">知识文章</span>


                </li>
                <li 
                    @click="serviceTo"
                    :class="{ active: activeItem === 'service' }"
                >
                    <img src="../../images/zixunjilu.png" alt="">
                    <span class="men-text">咨询记录</span>

                </li>
                <li 
                    @click="moodTo"
                    :class="{ active: activeItem === 'mood' }"
                >
                    <img src="../../images/qingxurizhi.png" alt="">
                    <span class="men-text">情绪日志</span>

                </li>
            </ul>
        </main>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTitleStore } from '@/stores/title'

const router = useRouter();
const activeItem = ref('data'); // 默认激活第一个菜单项
const route = useRoute();
const title = computed(() => {
    return route.meta.title || '默认标题';
});

const titleStore = useTitleStore()

watch(title, (newTitle) => {
    titleStore.setTitle(newTitle as string)
})
const isCollapse = computed(() => {
    return titleStore.isCollapse
});

const dataTo = () => {
    activeItem.value = 'data';
    
    router.push({name:'data'});
};

const knowTo = () => {
    activeItem.value = 'know';
    
    router.push({name:'know'});
};

const serviceTo = () => {
    activeItem.value = 'service';
   
    router.push({name:'service'});
};

const moodTo = () => {
    activeItem.value = 'mood';
    router.push({name:'mood'});
};
</script>
<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}


header{
    height: 80px;
    display: flex;
    justify-content: space-between;
        background: #e8edef;
        border-radius: 3px;
       transition: all 0.3s ease;

}
p>img{
    height: 70px;
}
h3{
    margin-top: 10px;
    margin-right: 15px;
}
.text>p{
    margin-top: -15px;
}
.aside{
    background: #efebeb;
    height: 100vh;
   overflow: hidden;
}
li{
    display: flex;
    margin-left: 20px;
    margin: 0 auto;

    border-radius: 6px;
    height: 60px;
    width: 190px;
    gap: 10px;

    align-items: center;
}
ul>li:first-child{
    margin-top: 20px;
}
li>img{
    height: 20px;
}
li>img:first-child{
    height: 22px;
}
li:hover{
    background: #eceff0;
    color: rgb(130, 161, 181);
    height: 72px;
    width: 210px;
    box-shadow: 1px 2px 3px;
}

li.active{
    background: #eef0f0;
    color: rgb(95, 132, 169);
    height: 72px;
    width: 210px;
    box-shadow: 1px 2px 3px;
}

:deep(.router-link-active) li{
    background: #bdc7cc;
    color: rgb(108, 149, 183);
    height: 72px;
    width: 210px;
    box-shadow: 1px 2px 3px;}

    // .men-text{
    //    transition: opacity 0.3s ease,width 0.3s ease;
    //    white-space: nowrap;

    // }
    // .aside:has(:isCollapse){
    //     .men-text{
    //         width: 0;
    //         opacity: 0;
    //         overflow: hidden;
    //     }
    //     li{
    //         width: 40px;
    //         padding: 0;
    //         justify-content: center;
    //     }
    // }
</style>