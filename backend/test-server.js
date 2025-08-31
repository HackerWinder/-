const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 简单的ping端点
app.get('/ping', (req, res) => {
  console.log('✅ Ping请求收到:', new Date().toISOString());
  res.json({ 
    message: 'pong',
    timestamp: new Date().toISOString(),
    status: 'healthy'
  });
});

// 简单的聊天端点
app.post('/chat', (req, res) => {
  console.log('✅ Chat请求收到:', req.body);
  
  const { message, userId } = req.body;
  
  if (!message) {
    return res.status(400).json({
      success: false,
      message: '消息不能为空',
      timestamp: new Date().toISOString()
    });
  }
  
  // 模拟AI回复
  const aiResponse = `收到您的消息："${message}"。这是一个测试回复，用于验证网络连接。`;
  
  console.log('🤖 AI回复:', aiResponse);
  
  res.json({
    success: true,
    message: aiResponse,
    timestamp: new Date().toISOString(),
    userId: userId || 'unknown'
  });
});

// 健康检查端点
app.get('/health', (req, res) => {
  console.log('✅ Health检查请求收到:', new Date().toISOString());
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      server: 'running',
      database: 'not_required',
      redis: 'not_required'
    }
  });
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 测试服务器启动成功!');
  console.log(`📍 本地访问: http://localhost:${PORT}`);
  console.log(`🌐 网络访问: http://192.168.3.56:${PORT}`);
  console.log('📱 小程序可以连接到这个服务器进行测试');
  console.log('⏹️  按 Ctrl+C 停止服务器');
});

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n🛑 正在关闭测试服务器...');
  process.exit(0);
});

// 错误处理
process.on('uncaughtException', (error) => {
  console.error('❌ 未捕获的异常:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ 未处理的Promise拒绝:', reason);
}); 