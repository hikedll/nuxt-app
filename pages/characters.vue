<template>
  <div class="characters-page">
    <h1>角色列表</h1>

    <!-- 加载状态 -->
    <div v-if="pending" class="loading-section">
      <div class="loading-spinner"></div>
      <p>正在加载角色数据...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-section">
      <h3>加载失败</h3>
      <p>{{ error.message }}</p>
      <button @click="refresh" class="retry-btn">重试</button>
    </div>

    <!-- 角色列表 -->
    <div v-else class="characters-grid">
      <div v-for="character in characterData" :key="character.id" class="character-card">
        <img :src="character.requestPath" :alt="character.name" class="character-image" />
        <div class="character-info">
          <h3 class="character-name">{{ character.name }}</h3>
          <p class="character-usage">
            {{ (character.usedCount / 1000).toFixed(1) }}k Used -
            {{ character.favoriteCount }} Likes
          </p>
        </div>
      </div>
    </div>

    <div class="pagination-container">
      <el-pagination
        :current-page="page"
        :page-size="limit"
        :total="total"
        layout="prev, pager, next"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup>

const page = ref(1);      // 当前页
const limit = ref(10);    // 每页条数
const total = ref();
const characterData = ref([]);

const handleCurrentChange = (val) => {
  page.value = val;
};

async function loadData() {
  const res = await fetch(
    `https://musicfile.fineshare.com/api/recommentmodelswithtag?tag=genshin-impact&page=${page.value}&limit=${limit.value}`
  );
  const data = await res.json();
  total.value = data.voiceCount;
  characterData.value = data.voices || [];
}

// 初始化加载
loadData();

// 监听页码变化重新请求
watch(page, () => {
  loadData();
});

// const res11 = await fetch(
//   "https://musicfile.fineshare.com/api/recommentmodelswithtag?tag=genshin-impact&page=1&limit="
// );
// const data = await res11.json();
// const characterData = data.voices;
// console.log(data.voices);
</script>

<style scoped>
.characters-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.loading-section {
  text-align: center;
  padding: 50px 0;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  margin: 0 auto;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.error-section {
  text-align: center;
  padding: 50px 0;
  color: #dc3545;
}

.retry-btn {
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}

.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.character-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.character-card:hover {
  transform: translateY(-5px);
}

.character-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.character-info {
  padding: 15px;
  text-align: center;
}

.character-name {
  margin: 0 0 10px 0;
  font-size: 1.1rem;
  color: #333;
}

.character-usage {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.pagination-container {
  margin-top: 30px;
  display: flex;
  justify-content: center;
}

.el-pagination {
  padding: 10px 0;
}
</style>
