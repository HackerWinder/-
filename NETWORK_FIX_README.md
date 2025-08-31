# 🔧 AI智能客服网络连接问题修复指南

## 问题描述
小程序前端无法连接到后端服务器，出现以下错误：
- 状态码: 0
- 错误信息: "request:fail timeout"
- 网络请求超时

## 问题分析
根据错误信息和代码分析，主要问题可能是：
1. **IP地址配置错误** - 小程序无法访问后端服务器IP
2. **网络环境限制** - 公司/学校网络可能阻止对外连接
3. **防火墙设置** - 系统防火墙阻止连接
4. **小程序开发工具配置** - 开发工具网络设置问题

## 解决方案

### 1. 确认后端服务器状态
```bash
# 检查后端服务是否运行
cd backend
node server.js

# 如果端口被占用，先停止其他服务
lsof -ti:3000 | xargs kill -9
```

### 2. 验证IP地址配置
```bash
# 获取本机IP地址
ifconfig | grep "inet " | grep -v 127.0.0.1

# 测试本地服务器连通性
curl http://192.168.3.56:3000/ping
```

### 3. 修复小程序配置
确保 `config/api.js` 中的IP地址正确：
```javascript
const API_CONFIG = {
  [ENV.DEV]: {
    baseUrl: 'http://192.168.3.56:3000', // 使用实际IP地址
    backupUrl: 'http://127.0.0.1:3000',  // 备用地址
    timeout: 30000,                       // 30秒超时
    retryCount: 3,                        // 重试3次
    retryDelay: 1000                      // 重试延迟1秒
  }
};
```

### 4. 使用网络测试功能
在小程序界面点击"网络测试"按钮，系统会自动测试：
- 主API服务器连通性
- 备用API服务器连通性  
- Dify服务连通性

### 5. 检查网络环境
如果所有测试都失败，可能是网络环境问题：

#### 公司/学校网络
- 联系网络管理员开放对外连接
- 使用VPN或代理服务器
- 配置内网DNS服务器

#### 个人网络
- 检查路由器防火墙设置
- 尝试切换网络（手机热点）
- 重启网络设备

### 6. 防火墙设置
#### macOS系统
```bash
# 检查防火墙状态
sudo pfctl -s info

# 允许Node.js访问网络
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --add /usr/local/bin/node
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --unblock /usr/local/bin/node
```

#### Windows系统
- 控制面板 → Windows Defender防火墙
- 允许应用通过防火墙
- 添加Node.js到允许列表

### 7. 替代方案
如果网络问题无法解决，可以考虑：

#### 本地AI模型
```javascript
// 使用本地AI模型替代Dify
const localAIResponse = await this.getLocalAIResponse(userInput);
```

#### 离线模式
```javascript
// 提供预设回复
const offlineResponses = {
  '你好': '您好！我是AI助手，很高兴为您服务。',
  '帮助': '我可以帮您解答问题，请告诉我您需要什么帮助？'
};
```

## 测试步骤

### 步骤1: 启动后端服务
```bash
cd backend
npm install
node server.js
```

### 步骤2: 测试后端连通性
```bash
# 测试ping端点
curl http://192.168.3.56:3000/ping

# 测试健康检查
curl http://192.168.3.56:3000/health
```

### 步骤3: 小程序网络测试
1. 打开小程序
2. 点击"网络测试"按钮
3. 查看测试结果
4. 根据结果进行相应修复

### 步骤4: 发送测试消息
1. 在聊天界面输入测试消息
2. 点击发送
3. 查看控制台日志
4. 确认网络请求成功

## 常见错误及解决方案

### 错误1: "request:fail timeout"
**原因**: 网络请求超时
**解决**: 
- 增加超时时间到30秒
- 检查网络连接
- 使用备用API地址

### 错误2: "request:fail"
**原因**: 网络连接失败
**解决**:
- 检查IP地址配置
- 确认后端服务运行
- 测试网络连通性

### 错误3: 状态码0
**原因**: 网络请求未完成
**解决**:
- 检查防火墙设置
- 验证网络环境
- 使用网络测试功能

## 调试技巧

### 1. 控制台日志
查看小程序控制台输出：
```
🌐 尝试请求: http://192.168.3.56:3000/chat
📤 请求数据: {message: "测试", userId: "user_123"}
❌ 请求失败: 超时错误
```

### 2. 网络面板
在开发者工具中查看网络请求：
- 请求URL
- 请求方法
- 响应状态
- 错误信息

### 3. 后端日志
查看后端服务器控制台：
```
GET /ping 200 2.345 ms
POST /chat 500 15.678 ms
```

## 预防措施

### 1. 定期网络检查
- 每周运行网络测试
- 监控API响应时间
- 记录网络异常

### 2. 配置监控
```javascript
// 添加网络监控
setInterval(() => {
  this.checkNetworkHealth();
}, 300000); // 每5分钟检查一次
```

### 3. 错误重试机制
```javascript
// 自动重试失败的请求
if (response.isError) {
  await this.retryRequest(url, data, retryCount - 1);
}
```

## 联系支持

如果问题仍然无法解决，请提供以下信息：
1. 错误日志截图
2. 网络测试结果
3. 系统环境信息
4. 网络环境描述

---

**注意**: 本指南基于当前代码结构编写，如果代码有更新，请相应调整配置。 