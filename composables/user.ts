import { computed } from 'vue'

export const useUser = () => {
  const userStore = useUserStore()
  
  // 计算属性：用户信息摘要
  const userInfo = computed(() => ({
    name: userStore.name,
    avatar: userStore.avatar,
    email: userStore.email,
    isLoggedIn: userStore.isLoggedIn
  }))

  return {
    name: computed(() => userStore.name),
    avatar: computed(() => userStore.avatar),
    email: computed(() => userStore.email),
    isLoggedIn: computed(() => userStore.isLoggedIn),
    login: userStore.login,
    logout: userStore.logout,
    token: computed(() => userStore.token)
  }
}