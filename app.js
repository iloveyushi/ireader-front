const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bookRoutes = require('./routes/book.routes');
//const authRoutes = require('./routes/auth.routes'); // 需自行实现登录注册接口
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // 静态文件托管

// 路由
//app.use('/api', authRoutes); // 登录注册接口
app.use('/api/books', bookRoutes); // 书籍相关接口

// 连接数据库
mongoose.connect('mongodb://localhost:27017/iReader', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB 连接成功'))
  .catch(err => console.error('MongoDB 连接失败:', err));

// 启动服务
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});