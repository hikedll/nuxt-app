export default defineEventHandler(() => {
  return {
    message: 'Hello from API!',
    timestamp: new Date().toISOString(),
    data: {
      title: 'useFetch  - This is a Title!!!',
      description: '这是一个 API 响应示例',
      items: ['项目1', '项目2', '项目3']
    }
  }
})