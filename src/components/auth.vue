<template>
   <div class="auth-layout">
    <div class="left-section">
         <h3>心理AI助手</h3>
         <p>每个深夜，每个焦虑的时候，我们都在这里。不必独自承受，心与心的连接温暖您的每一天</p>
         <img src="../images/auth.png" alt="未加载成功">
    </div>
    <div class="right-section">
        <router-view></router-view>
    </div>
    </div>
</template>
<script setup>

</script>
<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
.auth-layout{
    height: 100vh;
    display: flex;
    background: linear-gradient(135deg, #406c7d 0%, #bfc7cf 100%);
}
.left-section{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 50%;
    height: 100%;
  
    text-align: center;
    color: #080d2b;
}



.left-section>p{
  width: 280px;
}

.left-section>h3:hover{
font-size: 24px;
}
.left-section>p:hover{
    font-size:17px ;

}.left-section>img:hover{
    height: 220px;
}


.right-section{
    width: 50%;
    height: 100%;
}
</style>
