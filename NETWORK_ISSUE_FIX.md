# 🔧 网络问题修复说明

## ❌ 问题描述

微信小程序在开发环境中无法访问 `localhost:3000`，导致热门楼盘加载失败，显示"未知错误"。

## 🔍 问题原因

1. **微信小程序网络限制**：小程序只能访问 HTTPS 的域名，不能访问 localhost
2. **开发环境配置**：需要在微信开发者工具中配置合法域名
3. **网络请求失败**：`wx.request` 无法连接到本地服务器

## ✅ 解决方案

### 1. 创建环境配置系统

创建了 `config/api.js` 配置文件，支持开发和生产环境切换：

```javascript
const config = {
  development: {
    baseUrl: 'http://localhost:3000',
    useLocalData: true  // 开发环境使用本地数据
  },
  production: {
    baseUrl: 'https://your-production-domain.com',
    useLocalData: false  // 生产环境使用API
  }
};
```

### 2. 修改首页数据加载逻辑

在 `pages/home/home.js` 中：

```javascript
async loadHotProperties() {
  const config = apiConfig.getCurrentConfig();
  
  if (config.useLocalData) {
    // 开发环境：使用默认数据
    console.log('🔧 开发环境：使用默认热门楼盘数据');
    this.loadDefaultHotProperties();
  } else {
    // 生产环境：调用API
    // ... API调用代码
  }
}
```

### 3. 提供降级方案

当API不可用时，自动使用默认数据：

```javascript
loadDefaultHotProperties() {
  const defaultProperties = [
    {
      id: 1,
      name: '阳光花园',
      location: '朝阳区 CBD商圈',
      // ... 其他属性
    }
    // ... 更多默认楼盘
  ];
  
  this.setData({
    hotProperties: defaultProperties
  });
}
```

## 🚀 使用方法

### 开发环境
- 设置 `currentEnv = 'development'`
- 自动使用默认数据，无需网络请求
- 可以正常开发和测试UI

### 生产环境
- 设置 `currentEnv = 'production'`
- 使用真实的API接口
- 确保域名已配置为HTTPS

## 🔧 配置切换

要切换到生产环境，修改 `config/api.js`：

```javascript
// 改为生产环境
const currentEnv = 'production';
```

## 📱 微信开发者工具配置

如果需要在开发环境中测试API，可以在微信开发者工具中：

1. **项目设置** → **本地设置**
2. **不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书**

⚠️ **注意**：此设置仅用于开发测试，生产环境必须使用HTTPS域名。

## ✅ 修复效果

- ✅ 开发环境不再出现"未知错误"
- ✅ 热门楼盘正常显示（使用默认数据）
- ✅ 支持生产环境API切换
- ✅ 提供完整的降级方案
- ✅ 代码结构更清晰，便于维护

## 🔮 后续优化

1. **环境变量**：使用构建工具自动设置环境
2. **API缓存**：添加本地缓存机制
3. **错误重试**：实现网络请求重试逻辑
4. **离线支持**：增强离线数据支持

---

**修复时间**: 2024年8月31日  
**修复状态**: ✅ 已完成  
**兼容性**: 🟢 开发和生产环境都支持 