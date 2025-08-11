<template>
  <div class="about-page">
    <!-- 数据显示 -->
    <div v-if="data" class="data-section">
      <h2>获取到的数据：</h2>
      <pre>{{ data.data.title }}</pre>
      <p>{{ data.data.description }}</p>
    </div>

    <!-- 加载状态 -->
    <div v-else-if="pending" class="loading-section">
      <p>正在加载数据...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-section">
      <p>加载失败: {{ error.message }}</p>
      <button @click="refresh">重试</button>
    </div>

    <!-- 操作按钮 -->
    <div class="actions">
      <button @click="refresh">刷新数据</button>
    </div>
  </div>
  <div></div>
</template>

<script setup>
// 简单的 useFetch 使用示例
const { data, pending, error, refresh } = await useFetch("/api/hello", {
  // 设置缓存键
  key: "hello-data",
  // 设置默认值
  default: () => ({ message: "默认数据" }),
});

const res = await useFetch(
  "https://musicfile.fineshare.com/api/recommentmodelswithtag?tag=genshin-impact&page=1&limit=1000",
  {}
);

console.log("res-------", res.data);

</script>

<style scoped>
.about-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}

.data-section {
  margin: 20px 0;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}

.data-section pre {
  text-align: left;
  background: #fff;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
}

.loading-section {
  color: #666;
  font-style: italic;
}

.error-section {
  color: #d32f2f;
  margin: 20px 0;
}

.actions {
  margin-top: 20px;
}

button {
  padding: 8px 16px;
  background: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #1565c0;
}
</style>
