# Dify API 配置指南

## 概述
本项目已集成Dify AI工作流API，可以实现智能客服对话功能。

## 配置步骤

### 1. 获取Dify API信息
1. 登录 [Dify Cloud](https://cloud.dify.ai/)
2. 进入你的应用：`https://cloud.dify.ai/app/857c029c-d61c-4504-9354-d0c88cc0f1e3/develop`
3. 在"开发"页面找到"API访问"部分
4. 复制以下信息：
   - **API Token**：用于身份验证
   - **工作流API地址**：通常是 `https://cloud.dify.ai/v1/workflows/run`

### 2. 修改配置文件
编辑 `backend/config/dify.js` 文件：

```javascript
const DIFY_CONFIG = {
    // 工作流 API 地址
    WORKFLOW_API_URL: 'https://cloud.dify.ai/v1/workflows/run',
    
    // 应用 ID (已配置)
    APP_ID: '857c029c-d61c-4504-9354-d0c88cc0f1e3',
    
    // API Token (替换为你的真实Token)
    API_TOKEN: 'your_actual_api_token_here',
    
    // 请求超时时间 (毫秒)
    TIMEOUT: 30000
};
```

### 3. 测试配置
配置完成后，可以通过以下方式测试：

```bash
# 测试Dify API连接
curl http://localhost:3000/dify-test

# 测试聊天功能
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"你好","userId":"test_user"}'
```

## 功能特性

### 智能对话
- 自动调用Dify工作流API
- 维护用户会话上下文
- 支持多轮对话

### 会话管理
- Redis存储会话状态
- 自动清理过期会话
- 限制上下文长度（最近10条消息）

### 数据持久化
- MySQL存储聊天日志
- 记录用户消息和AI回复
- 支持会话追踪

### 错误处理
- API调用失败时使用默认回复
- 详细的错误日志记录
- 优雅降级处理

## 技术架构

```
用户消息 → /chat API → Redis会话存储 → Dify API → MySQL日志存储 → 返回AI回复
```

## 注意事项

1. **API Token安全**：不要在代码中硬编码Token，建议使用环境变量
2. **网络连接**：确保服务器能访问Dify Cloud服务
3. **超时设置**：根据网络情况调整TIMEOUT值
4. **错误监控**：定期检查日志中的API调用状态

## 故障排除

### 常见问题

1. **配置状态显示INCOMPLETE**
   - 检查API Token是否正确配置
   - 确认Token格式是否正确

2. **API调用失败**
   - 检查网络连接
   - 验证API地址是否正确
   - 确认Token是否有效

3. **超时错误**
   - 增加TIMEOUT值
   - 检查网络延迟

### 日志查看
服务器启动后，所有Dify API调用都会在控制台显示详细日志，包括：
- 发送的消息和上下文
- API调用结果
- 错误信息（如果有） 