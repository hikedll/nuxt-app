import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    avatar: '',
    email: '',
    token: '',
    isLoggedIn: false
  }),
  actions: {
    login(userData: { name: string; avatar: string; email: string; token: string }) {
      this.name = userData.name
      this.avatar = userData.avatar
      this.email = userData.email
      this.token = userData.token
      this.isLoggedIn = true
    },
    logout() {
      this.$reset() // 重置所有状态
    }
  },
  persist: true // 启用持久化
})