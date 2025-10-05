<template>
  <!-- 唯一根节点：UniApp 要求模板必须包含单个根容器 -->
  <view class="app-container">
    <!-- 路由出口：所有页面都会渲染到这里，不可删除 -->
    <router-view />
  </view>
</template>

<script>
// 纯组件逻辑，无多余引入（删除所有 package.json 相关引入）
export default {
  name: 'App',
  // 可根据需求添加生命周期（如 onLaunch），当前仅保留基础结构
  onLaunch() {
    // 可选：初始化时执行的逻辑（如获取用户信息、检查更新等）
    console.log('App 初始化完成');
  }
};
</script>

<style scoped>
/* 全局基础样式：确保页面占满屏幕，避免布局错乱 */
.app-container {
  width: 100vw;    /* 宽度占满屏幕 */
  height: 100vh;   /* 高度占满屏幕 */
  overflow: hidden; /* 隐藏溢出内容，避免滚动条 */
  background-color: #f5f5f5; /* 全局背景色，统一视觉 */
}
</style>