<template>
  <div class="working-page">
    <!-- 此页面正确地只有一个根元素 -->
    working页面内容
  </div>
  <Button size="large" @click="handlePinia('', '')" />

  <div>{{ foo }} + {{ useHe }}</div>

  <main>
    <h1>name: {{ website.name }}</h1>
    <p>desc: {{ website.description }}</p>
  </main>

  <button class="btnHand" @click="handlePinia('hik', 'desc')">Pinia</button>
</template>

<script setup lang="ts">
const foo = useFoo();
const useHe = useHello();

const website = useWebsiteStore();

const handlePinia = (name: string, description: string) => {
  website.setInfo(name, description);
};

// console.log("user", useHe);
</script>

<style scoped>
.working-page {
  padding: 20px;
  background-color: #f0f0f0;
  border-radius: 8px;
}
.btnHand {
  width: 100px;
  background-color: aqua;
  height: auto;
}
</style>
