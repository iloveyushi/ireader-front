// main.js - Vue3 适配版
import { createSSRApp } from 'vue'  // Vue3 需从 'vue' 引入 createSSRApp
import App from './App.vue'        // 补充 .vue 后缀（Vue3 推荐）
import request from './utils/request'  // 保留请求工具引入

// Vue3 初始化方式（替换 Vue2 的 new Vue()）
export function createApp() {
  const app = createSSRApp(App)
  // 全局挂载请求工具（Vue3 用 app.config.globalProperties 替代 Vue.prototype）
  app.config.globalProperties.$request = request
  return { app }
}