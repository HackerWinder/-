// pages/networkTest/networkTest.js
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
});