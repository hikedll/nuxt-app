<template>
  <div class="user-profile">
    <!-- 头像和基本信息 -->
    <div v-if="isLoggedIn" class="user-card">
      <img :src="avatar" alt="avator" class="avatar" />
      <div class="user-details">
        <h2>{{ name }}</h2>
        <div class="email-container">
          <span class="email-icon">📧</span>
          <p class="email-text">{{ email }}</p>
        </div>
      </div>
    </div>

    <!-- 未登录状态 -->
    <div v-else class="login-section">
      <button class="btn btn-primary" @click="mockLogin">模拟登录</button>
    </div>
    
    <!-- 登录状态下的操作按钮 -->
    <div v-if="isLoggedIn" class="action-section">
      <button class="btn btn-secondary" @click="mockLogout">退出登录</button>
    </div>
  </div>
</template>

<script setup>
const { 
  name,
  avatar, 
  email,
  isLoggedIn,
  login,
  logout
} = useUser()

// 模拟登录（实际项目中替换为真实登录逻辑）
const mockLogin = () => {
  login({
    name: '张三',
    avatar: 'https://www.vocalimage.app/_next/static/media/farlan.03e94121.png',
    email: 'zhangsan@example.com',
    token: 'mock-token-123456'
  })
}

const mockLogout = () => {
  logout()
}

</script>

<style scoped>
.user-profile {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 8px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.user-card {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.email-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.email-icon {
  font-size: 1.2rem;
  opacity: 0.7;
}

.email-text {
  color: #666;
  font-size: 0.95rem;
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.login-section,
.action-section {
  text-align: center;
  margin-top: 1.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: #f8f9fa;
  color: #495057;
  border: 1px solid #dee2e6;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.btn-secondary:hover {
  background: #e9ecef;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn:active {
  transform: translateY(0);
}
</style>