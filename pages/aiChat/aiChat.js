// pages/aiChat/aiChat.js
const { buildApiUrl, buildBackupApiUrl, API_ENDPOINTS, getApiConfig } = require('../../config/api.js');

Page({
  data: {
    messages: [],
    inputValue: '',
    isLoading: false,
    scrollToMessage: '',
    isOnline: true,
    showQuickReplies: true,
    quickReplies: [
      '我想了解楼盘信息',
      '如何预约看房？',
      '周边配套设施有哪些？',
      '价格区间是多少？',
      '有地铁房吗？',
      '学区房推荐'
    ],
    lastUserMessage: '' // 新增：保存最后发送的用户消息
  },

  // 页面加载
  onLoad(options) {
    console.log('🚀 AI聊天页面加载');
    
    // 初始化聊天界面
    this.initChat();
    
    // 测试网络连接
    this.testInitialNetwork();
  },

  // 测试初始网络连接
  async testInitialNetwork() {
    try {
      console.log('🔍 测试初始网络连接...');
      const apiConfig = getApiConfig();
      const testUrl = buildApiUrl(API_ENDPOINTS.HEALTH);
      
      console.log('🌐 测试URL:', testUrl);
      console.log('⚙️ API配置:', apiConfig);
      
      // 简单的网络连通性测试
      const response = await this.makeRequest(testUrl, 'test', apiConfig);
      
      if (response && response.statusCode === 200) {
        console.log('✅ 初始网络测试成功');
      } else {
        console.warn('⚠️ 初始网络测试异常:', response);
      }
      
    } catch (error) {
      console.error('❌ 初始网络测试失败:', error);
    }
  },

  // 初始化聊天界面
  initChat() {
    console.log('🔧 初始化聊天界面...');
    
    // 检查网络状态
    this.checkNetworkStatus();
    
    // 加载聊天历史
    this.loadChatHistory();
    
    // 如果没有聊天历史，设置欢迎消息
    if (this.data.messages.length === 0) {
      this.setWelcomeMessage();
    }
  },

  // 设置欢迎消息
  setWelcomeMessage() {
    const welcomeMessage = {
      id: Date.now(),
      type: 'ai',
      content: '您好！我是美房网的智能客服助手，很高兴为您服务。请问您需要了解什么房产信息？',
      time: this.formatTime(new Date()),
      isWelcome: true
    };
    
    this.setData({
      messages: [welcomeMessage]
    });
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
  },

  onShow() {
    // 页面显示时滚动到底部
    this.scrollToBottom();
  },

  // 加载聊天历史
  loadChatHistory() {
    const history = wx.getStorageSync('chatHistory') || [];
    this.setData({ messages: history });
  },

  // 保存聊天历史
  saveChatHistory() {
    wx.setStorageSync('chatHistory', this.data.messages);
  },

  // 输入变化
  onInput(e) {
    console.log('📝 输入变化:', e.detail.value);
    this.setData({ inputValue: e.detail.value });
  },

  // 输入框获得焦点
  onInputFocus() {
    this.setData({ showQuickReplies: false });
  },

  // 输入框失去焦点
  onInputBlur() {
    setTimeout(() => {
      this.setData({ showQuickReplies: true });
    }, 200);
  },

  // 发送快捷回复
  sendQuickReply(e) {
    const reply = e.currentTarget.dataset.reply;
    this.setData({ inputValue: reply });
    this.sendMessage();
  },

  // 发送消息
  sendMessage() {
    console.log('🚀 开始发送消息...');
    console.log('📝 输入值:', this.data.inputValue);
    console.log('⏳ 加载状态:', this.data.isLoading);
    
    const content = this.data.inputValue.trim();
    console.log('🧹 清理后的内容:', content);
    
    if (!content || this.data.isLoading) {
      console.log('❌ 发送被阻止:', !content ? '内容为空' : '正在加载中');
      return;
    }

    // 添加用户消息
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: content,
      time: this.formatTime(new Date()),
      isRetry: false
    };

    this.setData({
      messages: [...this.data.messages, userMessage],
      inputValue: '',
      isLoading: true,
      lastUserMessage: content // 保存最后发送的用户消息
    });

    // 滚动到底部
    this.scrollToBottom();

    // 调用后端API获取AI回复
    this.callBackendAPI(content);
  },

  // 调用后端API
  async callBackendAPI(userInput) {
    try {
      console.log('🤖 调用后端API，用户输入:', userInput);
      
      // 显示加载状态
      this.setData({ isLoading: true });
      
      // 获取API配置
      const apiConfig = getApiConfig();
      const chatUrl = buildApiUrl(API_ENDPOINTS.CHAT);
      const backupChatUrl = buildBackupApiUrl(API_ENDPOINTS.CHAT);
      
      console.log('🌐 主API地址:', chatUrl);
      console.log('🔄 备用API地址:', backupChatUrl);
      console.log('⚙️ API配置:', apiConfig);
      
      // 先测试网络连通性
      console.log('🔍 测试网络连通性...');
      
      // 尝试主API地址，带重试机制
      let response = await this.makeRequestWithRetry(chatUrl, userInput, apiConfig);
      
      // 如果主API失败，尝试备用API地址
      if (!response || !response.data || !response.data.success || response.isError) {
        console.log('🔄 主API失败，尝试备用API地址...');
        response = await this.makeRequestWithRetry(backupChatUrl, userInput, apiConfig);
      }

      console.log('📡 最终API响应:', response);
      console.log('📊 响应状态码:', response ? response.statusCode : 'N/A');
      console.log('📋 响应头:', response ? response.header : 'N/A');
      console.log('📝 响应数据:', response ? response.data : 'N/A');

      if (response && response.statusCode === 200 && response.data && response.data.success && !response.isError) {
        // API调用成功
        const aiResponse = response.data.message;
        console.log('✅ 收到AI回复:', aiResponse);
        
        // 添加AI回复消息
        const aiMessage = {
          id: Date.now() + 1,
          type: 'ai',
          content: aiResponse,
          time: this.formatTime(new Date()),
          isRetry: false
        };

        this.setData({
          messages: [...this.data.messages, aiMessage],
          isLoading: false
        });

        // 滚动到底部
        this.scrollToBottom();
        
        // 保存聊天历史
        this.saveChatHistory();
        
      } else {
        // API调用失败
        console.error('❌ 后端API调用失败:', response);
        console.error('❌ 状态码:', response ? response.statusCode : 'N/A');
        console.error('❌ 错误数据:', response ? response.data : 'N/A');
        console.error('❌ 是否错误响应:', response ? response.isError : 'N/A');
        
        // 显示详细的错误信息
        let errorMessage = '后端服务暂时不可用，请稍后再试';
        
        if (response && response.data) {
          if (response.data.message) {
            errorMessage = response.data.message;
          } else if (response.data.error) {
            errorMessage = response.data.error;
          }
        }
        
        // 如果是网络错误，提供更具体的提示
        if (response && response.isError) {
          if (response.data.message.includes('网络请求失败')) {
            errorMessage = '网络连接失败，请检查网络设置';
          } else if (response.data.message.includes('请求异常')) {
            errorMessage = '请求发送失败，请稍后再试';
          }
        }
        
        this.handleAPIError(errorMessage);
      }
      
    } catch (error) {
      console.error('❌ 调用后端API异常:', error);
      console.error('❌ 错误类型:', typeof error);
      console.error('❌ 错误消息:', error.message);
      console.error('❌ 错误详情:', error);
      
      // 根据错误类型提供不同的错误信息
      let errorMessage = '网络连接失败，请检查网络设置';
      
      if (error.errMsg && error.errMsg.includes('timeout')) {
        errorMessage = '请求超时，请稍后再试';
      } else if (error.errMsg && error.errMsg.includes('fail')) {
        errorMessage = '网络连接失败，请检查网络设置';
      }
      
      this.handleAPIError(errorMessage);
    }
  },

  // 发送HTTP请求（带重试机制）
  async makeRequestWithRetry(url, userInput, apiConfig, retryCount = 3) {
    for (let i = 0; i < retryCount; i++) {
      try {
        console.log(`🔄 第${i + 1}次尝试请求: ${url}`);
        const response = await this.makeRequest(url, userInput, apiConfig);
        
        // 如果请求成功，直接返回
        if (response && response.statusCode === 200 && response.data && response.data.success) {
          console.log(`✅ 第${i + 1}次请求成功`);
          return response;
        }
        
        // 如果是最后一次尝试，返回响应
        if (i === retryCount - 1) {
          console.log(`❌ 所有重试都失败了`);
          return response;
        }
        
        // 等待后重试
        console.log(`⏳ 等待${apiConfig.retryDelay || 2000}ms后重试...`);
        await new Promise(resolve => setTimeout(resolve, apiConfig.retryDelay || 2000));
        
      } catch (error) {
        console.error(`❌ 第${i + 1}次请求异常:`, error);
        
        // 如果是最后一次尝试，抛出错误
        if (i === retryCount - 1) {
          throw error;
        }
        
        // 等待后重试
        console.log(`⏳ 等待${apiConfig.retryDelay || 2000}ms后重试...`);
        await new Promise(resolve => setTimeout(resolve, apiConfig.retryDelay || 2000));
      }
    }
  },

  // 发送HTTP请求
  async makeRequest(url, userInput, apiConfig) {
    try {
      console.log(`🌐 尝试请求: ${url}`);
      console.log(`📤 请求数据:`, { message: userInput, userId: 'user_' + Date.now() });
      console.log(`⚙️ 请求配置:`, { timeout: apiConfig.timeout });
      
      return new Promise((resolve, reject) => {
        const requestTask = wx.request({
          url: url,
          method: 'POST',
          header: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          data: {
            message: userInput,
            userId: 'user_' + Date.now() // 生成临时用户ID
          },
          timeout: apiConfig.timeout || 30000, // 确保有默认超时时间
          enableHttp2: true, // 启用HTTP/2
          enableQuic: false, // 禁用QUIC
          success: (response) => {
            console.log(`✅ 请求成功: ${url}`, response.statusCode);
            console.log(`📥 响应数据:`, response.data);
            resolve(response);
          },
          fail: (error) => {
            console.error(`❌ 请求失败: ${url}`, error);
            console.error(`❌ 错误详情:`, {
              errMsg: error.errMsg,
              errno: error.errno,
              statusCode: error.statusCode
            });
            
            // 构造一个标准的错误响应对象
            const errorResponse = {
              statusCode: 0,
              data: {
                success: false,
                message: error.errMsg || '网络请求失败',
                error: error.errMsg || '网络请求失败'
              },
              header: {},
              isError: true
            };
            resolve(errorResponse); // 使用resolve而不是reject，让调用方处理
          }
        });
        
        // 设置请求超时处理
        setTimeout(() => {
          if (requestTask) {
            console.log(`⏰ 请求超时，取消请求: ${url}`);
            requestTask.abort();
          }
        }, (apiConfig.timeout || 30000) + 1000); // 给超时处理留1秒缓冲
        
      });
      
    } catch (error) {
      console.error(`❌ 请求异常: ${url}`, error);
      // 构造一个标准的错误响应对象
      return {
        statusCode: 0,
        data: {
          success: false,
          message: '请求异常',
          error: error.message || '请求异常'
        },
        header: {},
        isError: true
      };
    }
  },

  // 处理API错误
  handleAPIError(errorMessage) {
    console.error('❌ 处理API错误:', errorMessage);
    
    // 设置加载状态为false
    this.setData({ isLoading: false });
    
    // 显示错误提示
    wx.showToast({
      title: errorMessage,
      icon: 'none',
      duration: 3000
    });
    
    // 添加错误消息到聊天记录
    const errorMsg = {
      id: Date.now() + 1,
      type: 'ai',
      content: `抱歉，服务暂时不可用。${errorMessage}`,
      time: this.formatTime(new Date()),
      isError: true
    };

    this.setData({
      messages: [...this.data.messages, errorMsg]
    });

    // 滚动到底部
    this.scrollToBottom();
    
    // 保存聊天历史
    this.saveChatHistory();
  },

  // 网络测试功能
  testNetwork() {
    console.log('🔍 开始网络测试...');
    
    wx.showLoading({
      title: '网络测试中...',
      mask: true
    });
    
    // 测试网络连通性
    this.testNetworkConnectivity();
  },

  // 测试网络连通性
  async testNetworkConnectivity() {
    try {
      const apiConfig = getApiConfig();
      const testUrls = [
        { name: '主API服务器', url: buildApiUrl(API_ENDPOINTS.PING) },
        { name: '备用API服务器', url: buildBackupApiUrl(API_ENDPOINTS.PING) },
        { name: 'Dify服务', url: 'https://cloud.dify.ai' }
      ];
      
      const results = [];
      
      for (const testUrl of testUrls) {
        try {
          console.log(`🔍 测试: ${testUrl.name} - ${testUrl.url}`);
          
          const startTime = Date.now();
          const response = await this.testSingleUrl(testUrl.url);
          const endTime = Date.now();
          const responseTime = endTime - startTime;
          
          results.push({
            name: testUrl.name,
            url: testUrl.url,
            success: true,
            responseTime,
            status: response.status || 'N/A'
          });
          
          console.log(`✅ ${testUrl.name} 测试成功，响应时间: ${responseTime}ms`);
          
        } catch (error) {
          console.error(`❌ ${testUrl.name} 测试失败:`, error);
          
          results.push({
            name: testUrl.name,
            url: testUrl.url,
            success: false,
            error: error.message || error.errMsg || '未知错误'
          });
        }
      }
      
      // 显示测试结果
      this.showNetworkTestResults(results);
      
    } catch (error) {
      console.error('❌ 网络测试异常:', error);
      wx.hideLoading();
      wx.showToast({
        title: '网络测试失败',
        icon: 'none',
        duration: 3000
      });
    }
  },

  // 测试单个URL
  testSingleUrl(url) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: url,
        method: 'GET',
        timeout: 10000,
        success: resolve,
        fail: reject
      });
    });
  },

  // 显示网络测试结果
  showNetworkTestResults(results) {
    wx.hideLoading();
    
    let successCount = 0;
    let failCount = 0;
    
    results.forEach(result => {
      if (result.success) {
        successCount++;
      } else {
        failCount++;
      }
    });
    
    // 构建结果消息
    let resultMessage = `网络测试完成\n\n`;
    resultMessage += `✅ 成功: ${successCount} 个\n`;
    resultMessage += `❌ 失败: ${failCount} 个\n\n`;
    
    results.forEach(result => {
      if (result.success) {
        resultMessage += `✅ ${result.name}: ${result.responseTime}ms\n`;
      } else {
        resultMessage += `❌ ${result.name}: ${result.error}\n`;
      }
    });
    
    // 添加建议
    if (failCount > 0) {
      resultMessage += `\n💡 建议:\n`;
      if (failCount === results.length) {
        resultMessage += `• 检查网络连接\n`;
        resultMessage += `• 检查防火墙设置\n`;
        resultMessage += `• 尝试切换网络\n`;
      } else if (results[0].success && !results[1].success) {
        resultMessage += `• 主服务器正常，备用服务器异常\n`;
        resultMessage += `• 建议使用主服务器\n`;
      } else if (!results[0].success && results[1].success) {
        resultMessage += `• 主服务器异常，备用服务器正常\n`;
        resultMessage += `• 建议使用备用服务器\n`;
      }
    }
    
    wx.showModal({
      title: '网络测试结果',
      content: resultMessage,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 重试消息
  retryMessage(e) {
    const messageId = e.currentTarget.dataset.id;
    const message = this.data.messages.find(msg => msg.id === messageId);
    
    if (message && message.content) {
      console.log(`🔄 重试消息: ${message.content}`);
      
      // 移除错误消息
      const updatedMessages = this.data.messages.filter(msg => msg.id !== messageId);
      this.setData({ messages: updatedMessages });
      
      // 设置输入值并发送消息
      this.setData({ inputValue: message.content });
      this.sendMessage();
    }
  },

  // 输入框内容变化
  onInputChange(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: 'AI智能客服 - 专业解答房产问题',
      path: '/pages/aiChat/aiChat'
    };
  },

  // 页面分享到朋友圈
  onShareTimeline() {
    return {
      title: 'AI智能客服 - 专业解答房产问题'
    };
  },

  // 格式化时间
  formatTime(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  // 滚动到底部
  scrollToBottom() {
    setTimeout(() => {
      const messages = this.data.messages;
      if (messages.length > 0) {
        const lastMessage = messages[messages.length - 1];
        this.setData({
          scrollToMessage: `msg-${lastMessage.id}`
        });
      }
    }, 100);
  },

  // 清空聊天
  clearChat() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有聊天记录吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ messages: [] });
          wx.removeStorageSync('chatHistory');
          wx.showToast({
            title: '聊天记录已清空',
            icon: 'success'
          });
        }
      }
    });
  },

  // 显示聊天历史
  showHistory() {
    const history = wx.getStorageSync('chatHistory') || [];
    if (history.length === 0) {
      wx.showToast({
        title: '暂无聊天记录',
        icon: 'none'
      });
      return;
    }
    
    wx.showModal({
      title: '聊天历史',
      content: `共有 ${history.length} 条聊天记录`,
      showCancel: false,
      confirmText: '知道了'
    });
  }
}); 