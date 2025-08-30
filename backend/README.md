# 后端服务

## 安装依赖
```bash
npm install
```

## 启动服务
```bash
# 生产环境
npm start

# 开发环境（自动重启）
npm run dev
```

## API接口

### GET /ping
测试接口，返回pong消息
- **URL**: `http://localhost:3000/ping`
- **方法**: GET
- **响应**: `{"message": "pong"}`

### POST /chat
聊天接口，返回模拟AI回复
- **URL**: `http://localhost:3000/chat`
- **方法**: POST
- **请求体**: `{"message": "用户消息"}`
- **响应**: 
```json
{
  "success": true,
  "message": "AI: 我是智能客服，请问有什么可以帮您？",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 端口配置
默认端口：3000

如需修改端口，请编辑 `server.js` 文件中的 `PORT` 变量。 