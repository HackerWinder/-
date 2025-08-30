// pages/aiChat/aiChat.js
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
    ]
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
      isLoading: true
    });

    // 滚动到底部
    this.scrollToBottom();

    // 模拟AI回复
    this.simulateAIResponse(content);
  },

  // 发送快捷回复
  sendQuickReply(e) {
    const reply = e.currentTarget.dataset.reply;
    this.setData({ inputValue: reply });
    this.sendMessage();
  },

  // 模拟AI回复
  simulateAIResponse(userInput) {
    // 模拟网络延迟
    setTimeout(() => {
      let aiResponse = this.generateAIResponse(userInput);
      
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
    }, 1500);
  },

  // 生成AI回复
  generateAIResponse(userInput) {
    const responses = {
      '楼盘': '我们有很多优质楼盘推荐，包括住宅、商业、投资等不同类型。您想了解哪个区域的楼盘呢？',
      '预约': '预约看房很简单，您可以告诉我您感兴趣的具体楼盘和时间，我会为您安排专业的销售顾问。',
      '配套': '我们每个楼盘都有详细的配套信息，包括交通、教育、商业、医疗等。您想了解哪个楼盘的配套呢？',
      '价格': '价格因楼盘、户型、楼层等因素而异。我可以为您推荐适合您预算的楼盘，请告诉我您的预算范围。',
      '地铁': '我们有很多地铁房，包括地铁1号线、2号线、4号线等沿线的优质楼盘。您对哪个地铁线路感兴趣？',
      '学区': '我们有很多优质学区房，包括重点小学、中学周边的楼盘。您想了解哪个学校的学区房呢？'
    };

    // 根据用户输入匹配回复
    for (const [key, response] of Object.entries(responses)) {
      if (userInput.includes(key)) {
        return response;
      }
    }

    // 默认回复
    return '感谢您的咨询！我是AI智能客服，可以帮您了解楼盘信息、预约看房、查询配套等。请告诉我您具体需要什么帮助？';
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

  // 格式化时间
  formatTime(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  // 重试发送消息
  retryMessage(messageId) {
    const messages = this.data.messages.map(msg => {
      if (msg.id === messageId) {
        return { ...msg, isRetry: true };
      }
      return msg;
    });

    this.setData({ messages });

    // 模拟重试
    setTimeout(() => {
      const retryMessages = this.data.messages.map(msg => {
        if (msg.id === messageId) {
          return { ...msg, isRetry: false };
        }
        return msg;
      });

      this.setData({ messages: retryMessages });
    }, 2000);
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
  }
}); 