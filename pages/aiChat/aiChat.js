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

  onLoad(options) {
    console.log('AI客服页面加载', options);
    
    // 如果有楼盘ID参数，添加到快捷回复
    if (options.propertyId) {
      this.setData({
        quickReplies: [
          ...this.data.quickReplies,
          `我想了解楼盘${options.propertyId}的详细信息`
        ]
      });
    }
    
    // 加载聊天历史
    this.loadChatHistory();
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

  // 输入变化
  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  // 发送消息
  sendMessage() {
    const content = this.data.inputValue.trim();
    if (!content || this.data.isLoading) return;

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

  // 发送快捷回复
  sendQuickReply(e) {
    const reply = e.currentTarget.dataset.reply;
    this.setData({ inputValue: reply });
    this.sendMessage();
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
      
      // 尝试主API地址
      let response = await this.makeRequest(chatUrl, userInput, apiConfig);
      
      // 如果主API失败，尝试备用API地址
      if (!response || !response.data || !response.data.success || response.isError) {
        console.log('🔄 主API失败，尝试备用API地址...');
        response = await this.makeRequest(backupChatUrl, userInput, apiConfig);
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

  // 发送HTTP请求
  async makeRequest(url, userInput, apiConfig) {
    try {
      console.log(`🌐 尝试请求: ${url}`);
      
      return new Promise((resolve, reject) => {
        wx.request({
          url: url,
          method: 'POST',
          header: {
            'Content-Type': 'application/json'
          },
          data: {
            message: userInput,
            userId: 'user_' + Date.now() // 生成临时用户ID
          },
          timeout: apiConfig.timeout,
          success: (response) => {
            console.log(`✅ 请求成功: ${url}`, response.statusCode);
            resolve(response);
          },
          fail: (error) => {
            console.error(`❌ 请求失败: ${url}`, error);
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

  // 重试发送消息
  retryMessage(e) {
    const messageId = e.currentTarget.dataset.id;
    const message = this.data.messages.find(msg => msg.id === messageId);
    
    if (message && message.originalMessage) {
      // 移除错误消息
      const updatedMessages = this.data.messages.filter(msg => msg.id !== messageId);
      this.setData({ messages: updatedMessages });
      
      // 重新发送原始消息
      this.setData({ inputValue: message.originalMessage });
      this.sendMessage();
    }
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
      title: '清空聊天',
      content: '确定要清空所有聊天记录吗？',
      confirmText: '确定',
      cancelText: '取消',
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
    const history = this.data.messages;
    if (history.length === 0) {
      wx.showToast({
        title: '暂无聊天记录',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '聊天记录',
      content: `共有 ${history.length} 条聊天记录`,
      confirmText: '查看详情',
      cancelText: '关闭',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '历史记录功能开发中',
            icon: 'none'
          });
        }
      }
    });
  }
}); 