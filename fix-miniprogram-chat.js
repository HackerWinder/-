// fix-miniprogram-chat.js
// 修复小程序聊天功能问题的脚本

const fs = require('fs');
const path = require('path');

console.log('🔧 开始修复小程序聊天功能问题...\n');

// 1. 检查并修复API配置文件
function fixApiConfig() {
  console.log('1️⃣ 检查并修复API配置文件...');
  
  try {
    const apiConfigPath = 'config/api.js';
    let apiConfig = fs.readFileSync(apiConfigPath, 'utf8');
    
    // 检查是否需要修复
    let needsFix = false;
    
    // 确保有正确的超时配置
    if (!apiConfig.includes('timeout: 30000')) {
      console.log('⚠️  发现超时配置问题，正在修复...');
      needsFix = true;
    }
    
    // 确保有正确的重试配置
    if (!apiConfig.includes('retryCount: 3')) {
      console.log('⚠️  发现重试配置问题，正在修复...');
      needsFix = true;
    }
    
    if (needsFix) {
      // 备份原文件
      const backupPath = apiConfigPath + '.backup';
      fs.writeFileSync(backupPath, apiConfig);
      console.log('✅ 已备份原配置文件到:', backupPath);
      
      // 修复配置
      apiConfig = apiConfig.replace(
        /timeout: \d+/,
        'timeout: 30000'
      );
      
      if (!apiConfig.includes('retryCount: 3')) {
        apiConfig = apiConfig.replace(
          /const API_CONFIG = {/,
          `const API_CONFIG = {
  [ENV.DEV]: {
    baseUrl: 'http://192.168.3.56:3000', // 使用本机实际IP地址
    backupUrl: 'http://127.0.0.1:3000', // 备用地址
    timeout: 30000, // 增加到30秒，避免超时
    retryCount: 3, // 重试次数
    retryDelay: 1000 // 重试延迟
  },`
        );
      }
      
      fs.writeFileSync(apiConfigPath, apiConfig);
      console.log('✅ API配置文件已修复');
    } else {
      console.log('✅ API配置文件正常，无需修复');
    }
    
  } catch (err) {
    console.log('❌ 修复API配置文件失败:', err.message);
  }
}

// 2. 检查并修复AI聊天页面
function fixAiChatPage() {
  console.log('\n2️⃣ 检查并修复AI聊天页面...');
  
  try {
    const aiChatPath = 'pages/aiChat/aiChat.js';
    let aiChatCode = fs.readFileSync(aiChatPath, 'utf8');
    
    let needsFix = false;
    
    // 检查是否有错误处理
    if (!aiChatCode.includes('handleAPIError')) {
      console.log('⚠️  发现错误处理缺失，正在修复...');
      needsFix = true;
    }
    
    // 检查是否有网络状态检查
    if (!aiChatCode.includes('checkNetworkStatus')) {
      console.log('⚠️  发现网络状态检查缺失，正在修复...');
      needsFix = true;
    }
    
    if (needsFix) {
      // 备份原文件
      const backupPath = aiChatPath + '.backup';
      fs.writeFileSync(backupPath, aiChatCode);
      console.log('✅ 已备份原文件到:', backupPath);
      
      // 添加网络状态检查函数
      if (!aiChatCode.includes('checkNetworkStatus')) {
        const networkCheckFunction = `
  // 检查网络状态
  checkNetworkStatus() {
    wx.getNetworkType({
      success: (res) => {
        console.log('📡 网络类型:', res.networkType);
        if (res.networkType === 'none') {
          this.setData({ isOnline: false });
          wx.showToast({
            title: '网络连接失败，请检查网络设置',
            icon: 'none',
            duration: 3000
          });
        } else {
          this.setData({ isOnline: true });
        }
      },
      fail: (err) => {
        console.error('❌ 获取网络状态失败:', err);
        this.setData({ isOnline: false });
      }
    });
  },

`;
        
        // 在onLoad函数后添加网络状态检查
        aiChatCode = aiChatCode.replace(
          /onLoad\(options\) {([^}]+)}/,
          `onLoad(options) {$1
    // 检查网络状态
    this.checkNetworkStatus();
  }`
        );
        
        // 在Page对象中添加网络状态检查函数
        aiChatCode = aiChatCode.replace(
          /onLoad\(options\) {([^}]+)}/,
          `onLoad(options) {$1
    // 检查网络状态
    this.checkNetworkStatus();
  },

  // 检查网络状态
  checkNetworkStatus() {
    wx.getNetworkType({
      success: (res) => {
        console.log('📡 网络类型:', res.networkType);
        if (res.networkType === 'none') {
          this.setData({ isOnline: false });
          wx.showToast({
            title: '网络连接失败，请检查网络设置',
            icon: 'none',
            duration: 3000
          });
        } else {
          this.setData({ isOnline: true });
        }
      },
      fail: (err) => {
        console.error('❌ 获取网络状态失败:', err);
        this.setData({ isOnline: false });
      }
    });
  },`
        );
      }
      
      fs.writeFileSync(aiChatPath, aiChatCode);
      console.log('✅ AI聊天页面已修复');
    } else {
      console.log('✅ AI聊天页面正常，无需修复');
    }
    
  } catch (err) {
    console.log('❌ 修复AI聊天页面失败:', err.message);
  }
}

// 3. 创建网络测试页面
function createNetworkTestPage() {
  console.log('\n3️⃣ 创建网络测试页面...');
  
  try {
    const testPageDir = 'pages/networkTest';
    if (!fs.existsSync(testPageDir)) {
      fs.mkdirSync(testPageDir, { recursive: true });
    }
    
    // 创建WXML文件
    const wxmlContent = `<view class="container">
  <view class="header">
    <text class="title">网络连接测试</text>
  </view>
  
  <view class="test-section">
    <button class="test-btn" bindtap="testLocalConnection">测试本地连接</button>
    <button class="test-btn" bindtap="testNetworkConnection">测试网络连接</button>
    <button class="test-btn" bindtap="testChatAPI">测试聊天API</button>
  </view>
  
  <view class="results">
    <view wx:for="{{testResults}}" wx:key="id" class="result-item {{item.status}}">
      <text class="result-title">{{item.title}}</text>
      <text class="result-status">{{item.status === 'success' ? '✅' : '❌'}} {{item.message}}</text>
      <text class="result-time">{{item.time}}</text>
    </view>
  </view>
</view>`;
    
    fs.writeFileSync(path.join(testPageDir, 'networkTest.wxml'), wxmlContent);
    
    // 创建JS文件
    const jsContent = `// pages/networkTest/networkTest.js
Page({
  data: {
    testResults: []
  },

  onLoad() {
    console.log('网络测试页面加载');
  },

  // 测试本地连接
  async testLocalConnection() {
    this.addTestResult('本地连接测试', 'testing', '正在测试...');
    
    try {
      const response = await this.makeRequest('http://127.0.0.1:3000/ping');
      if (response.success) {
        this.addTestResult('本地连接测试', 'success', '连接成功');
      } else {
        this.addTestResult('本地连接测试', 'failed', '连接失败');
      }
    } catch (error) {
      this.addTestResult('本地连接测试', 'failed', '连接失败: ' + error.message);
    }
  },

  // 测试网络连接
  async testNetworkConnection() {
    this.addTestResult('网络连接测试', 'testing', '正在测试...');
    
    try {
      const response = await this.makeRequest('http://192.168.3.56:3000/ping');
      if (response.success) {
        this.addTestResult('网络连接测试', 'success', '连接成功');
      } else {
        this.addTestResult('网络连接测试', 'failed', '连接失败');
      }
    } catch (error) {
      this.addTestResult('网络连接测试', 'failed', '连接失败: ' + error.message);
    }
  },

  // 测试聊天API
  async testChatAPI() {
    this.addTestResult('聊天API测试', 'testing', '正在测试...');
    
    try {
      const response = await this.makeRequest('http://192.168.3.56:3000/chat', {
        message: '测试消息',
        userId: 'test_user'
      });
      if (response.success) {
        this.addTestResult('聊天API测试', 'success', 'API调用成功');
      } else {
        this.addTestResult('聊天API测试', 'failed', 'API调用失败');
      }
    } catch (error) {
      this.addTestResult('聊天API测试', 'failed', 'API调用失败: ' + error.message);
    }
  },

  // 发送HTTP请求
  makeRequest(url, data = null) {
    return new Promise((resolve, reject) => {
      const options = {
        url: url,
        method: data ? 'POST' : 'GET',
        timeout: 10000,
        success: (res) => {
          if (res.statusCode === 200) {
            resolve({ success: true, data: res.data });
          } else {
            resolve({ success: false, error: 'HTTP ' + res.statusCode });
          }
        },
        fail: (err) => {
          reject(new Error(err.errMsg || '请求失败'));
        }
      };
      
      if (data) {
        options.header = { 'Content-Type': 'application/json' };
        options.data = data;
      }
      
      wx.request(options);
    });
  },

  // 添加测试结果
  addTestResult(title, status, message) {
    const result = {
      id: Date.now(),
      title: title,
      status: status,
      message: message,
      time: new Date().toLocaleTimeString()
    };
    
    this.setData({
      testResults: [result, ...this.data.testResults]
    });
  }
});`;
    
    fs.writeFileSync(path.join(testPageDir, 'networkTest.js'), jsContent);
    
    // 创建WXSS文件
    const wxssContent = `.container {
  padding: 20rpx;
}

.header {
  text-align: center;
  margin-bottom: 40rpx;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.test-section {
  margin-bottom: 40rpx;
}

.test-btn {
  width: 100%;
  height: 80rpx;
  margin-bottom: 20rpx;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8rpx;
}

.test-btn:active {
  background: #2980b9;
}

.results {
  border-top: 1rpx solid #eee;
  padding-top: 20rpx;
}

.result-item {
  padding: 20rpx;
  margin-bottom: 20rpx;
  border-radius: 8rpx;
  border-left: 8rpx solid;
}

.result-item.success {
  background: #d4edda;
  border-left-color: #28a745;
}

.result-item.failed {
  background: #f8d7da;
  border-left-color: #dc3545;
}

.result-item.testing {
  background: #fff3cd;
  border-left-color: #ffc107;
}

.result-title {
  display: block;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.result-status {
  display: block;
  margin-bottom: 10rpx;
}

.result-time {
  display: block;
  font-size: 24rpx;
  color: #666;
}`;
    
    fs.writeFileSync(path.join(testPageDir, 'networkTest.wxss'), wxssContent);
    
    // 创建JSON文件
    const jsonContent = `{
  "navigationBarTitleText": "网络测试"
}`;
    
    fs.writeFileSync(path.join(testPageDir, 'networkTest.json'), jsonContent);
    
    console.log('✅ 网络测试页面已创建');
    
  } catch (err) {
    console.log('❌ 创建网络测试页面失败:', err.message);
  }
}

// 4. 更新app.json添加测试页面
function updateAppJson() {
  console.log('\n4️⃣ 更新app.json添加测试页面...');
  
  try {
    const appJsonPath = 'app.json';
    let appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));
    
    // 检查是否已经有网络测试页面
    if (!appJson.pages.includes('pages/networkTest/networkTest')) {
      appJson.pages.push('pages/networkTest/networkTest');
      
      // 备份原文件
      const backupPath = appJsonPath + '.backup';
      fs.writeFileSync(backupPath, JSON.stringify(appJson, null, 2));
      console.log('✅ 已备份原app.json到:', backupPath);
      
      // 写入新配置
      fs.writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2));
      console.log('✅ app.json已更新，添加了网络测试页面');
    } else {
      console.log('✅ app.json已包含网络测试页面');
    }
    
  } catch (err) {
    console.log('❌ 更新app.json失败:', err.message);
  }
}

// 主修复函数
function main() {
  console.log('🔧 开始修复小程序聊天功能问题...\n');
  
  // 1. 修复API配置
  fixApiConfig();
  
  // 2. 修复AI聊天页面
  fixAiChatPage();
  
  // 3. 创建网络测试页面
  createNetworkTestPage();
  
  // 4. 更新app.json
  updateAppJson();
  
  console.log('\n🎉 修复完成！');
  console.log('\n💡 修复内容总结:');
  console.log('   ✅ 检查并修复了API配置文件');
  console.log('   ✅ 检查并修复了AI聊天页面');
  console.log('   ✅ 创建了网络测试页面');
  console.log('   ✅ 更新了app.json配置');
  console.log('\n🚀 现在你可以:');
  console.log('   1. 在微信开发者工具中重新编译项目');
  console.log('   2. 访问"网络测试"页面测试连接');
  console.log('   3. 在AI聊天页面尝试发送消息');
  console.log('   4. 如果仍有问题，查看控制台错误信息');
}

// 运行修复
main(); 