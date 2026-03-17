import { defineStore } from 'pinia'
export const useTitleStore = defineStore('title', {
    state: () => ({
        title: '数据分析',
        isCollapse: false

    }),
    actions: {
        setTitle(newTitle: string) {
            this.title = newTitle
        },
        toggleCollapse() {
            this.isCollapse=!this.isCollapse
        }
        
    }
})