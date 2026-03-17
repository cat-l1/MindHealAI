import service from '@/utils/requst'
export function register(data:any){
    return service.post('/user/add',data)
}
export function startSession(data:any){
    return service.post('/psychological-chat/session/start',data)
}
export function getSessionList(params:any){
    return service.get('/psychological-chat/sessions',{params:params})
}
export function deleteSession(sessionId:any){
    return service.delete(`/psychological-chat/sessions/${sessionId}`)
}
export function getSessionDetail(sessionId:any){
    
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
export function getSessionEmotion(sessionId:any){
    return service.get(`/psychological-chat/session/${sessionId}/emotion`)
}
export function addEmotionDiary(data:any){
    return service.post('/emotion-diary',data)
}
export function getKnowledgeList(params:any){
    return service.get('/knowledge/article/page',{params:params})
}
export function getKnowledgeDetail(articleId:any){
    return service.get(`/knowledge/article/${articleId}`)
}
