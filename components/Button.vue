<template>
  <div class="button-wrapper">
    <button
      class="button"
      :style="{
        width: width,
        backgroundColor: bgColor,
        borderColor: borderColor,
        borderRadius: borderRadius,
      }"
      @click="$emit('click')"
    >
      {{ text }}
    </button>
  </div>
</template>


<script setup>
// 定义组件的 props
const props = defineProps({
  text: {
    type: String,
    default: 'Submit'
  },
  width: {
    type: String,
    default: '200px'
  },
  bgColor: {
    type: String,
    default: '#f9cd83' // 默认绿色
  },
  borderColor: {
    type: String,
    default: 'transparent'
  },
  borderRadius: {
    type: String,
    default: '10px'
  }
})

// 定义可触发的事件
defineEmits(['click'])
</script>

<style scoped>
.button-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.button {
  margin: 20px auto;
  padding: 10px 20px;
  color: black;
  border: 2px solid;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
}

.button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}
</style>