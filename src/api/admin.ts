import service from '@/utils/requst'
export function login(data:any){
    return service.post('/user/login',data)


}
export function categoryTree(){
    return service.get('/knowledge/category/tree')


}
export function articlePage(params:any){
    return service.get('/knowledge/article/page',{params:params})


}
export function uploadFile(file:File,businessInfo:any){
    const formData = new FormData()
    formData.append('file',file)
    formData.append('businessType','ARTICLE')
    formData.append('businessId',businessInfo.businessId)
    formData.append('businessField','cover')
    return service.post('/file/upload',formData,{
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })

}
export function createArticle(data:any){
    return service.post('/knowledge/article',data)
}
export function getArticleDetail(id:any){
    return service.get(`/knowledge/article/${id}`)
}
export function updateArticle(id:any,data:any){
    return service.put(`/knowledge/article/${id}`,data)
}
export function changeArticleStatus(id:any,data:any){
    return service.put(`/knowledge/article/${id}/status`,data)
}
export function deleteArticle(id:any){
    return service.delete(`/knowledge/article/${id}`)
}
export function getChatSessions(params:any){
    return service.get('/psychological-chat/sessions',{params:params})
}
export function getChatSessionDetail(sessionId:any){
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
export function getEmotionalPage(params:any){
    return service.get('/emotion-diary/admin/page',{params:params})
}
export function deleteEmotional(id:any){
    return service.delete(`/emotion-diary/admin/${id}`)
}
export function getAnalyticsOverview(){
    return service.get('/data-analytics/overview')
}
export function logout(){
    
    return service.post('/user/logout')
}