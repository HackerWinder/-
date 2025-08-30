// pages/aiChat/aiChat.js
Page({
  data: {
    messages: [
      {
        id: 1,
        type: 'ai',
        content: '您好！我是智能客服助手，很高兴为您服务。请问有什么可以帮助您的吗？',
        time: new Date().toLocaleTimeString()
      }
    ],
    inputValue: '',
    isLoading: false,
    retryCount: 0,
    maxRetries: 3
  },

  onLoad() {
    console.log('aiChat页面加载')
  },

  // 输入框内容变化
  onInput(e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  // 发送消息
  sendMessage() {
    if (!this.data.inputValue.trim() || this.data.isLoading) {
      return
    }

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: this.data.inputValue,
      time: new Date().toLocaleTimeString()
    }

    // 添加用户消息到列表
    this.setData({
      messages: [...this.data.messages, userMessage],
      inputValue: '',
      isLoading: true
    })

    // 调用后端chat API
    this.callChatAPI(userMessage.content, 0)
  },

  // 调用聊天API（带重试机制）
  callChatAPI(message, retryAttempt = 0) {
    const requestTask = wx.request({
      url: 'http://localhost:3000/chat',
      method: 'POST',
      data: {
        message: message,
        userId: 'user_' + Date.now() // 生成临时用户ID
      },
      timeout: 20000, // 20秒超时
      success: (res) => {
        this.setData({ isLoading: false })
        
        if (res.data.success) {
          const aiMessage = {
            id: Date.now() + 1,
            type: 'ai',
            content: res.data.message,
            time: new Date().toLocaleTimeString(),
            difyStatus: res.data.difyStatus || 'success'
          }
          
          this.setData({
            messages: [...this.data.messages, aiMessage],
            retryCount: 0 // 重置重试计数
          })

          // 如果Dify服务有问题，显示提示
          if (res.data.difyStatus && res.data.difyStatus !== 'success') {
            this.showServiceStatus(res.data.difyStatus, res.data.difyError)
          }
        } else {
          this.handleAPIError(res.data.message || '服务暂时不可用', retryAttempt)
        }
      },
      fail: (err) => {
        console.error('API调用失败:', err)
        this.handleAPIError(this.getErrorMessage(err), retryAttempt)
      }
    })

    // 保存请求任务，用于取消
    this.requestTask = requestTask
  },

  // 处理API错误
  handleAPIError(errorMessage, retryAttempt) {
    this.setData({ isLoading: false })
    
    if (retryAttempt < this.data.maxRetries) {
      // 显示重试提示
      const retryMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: `连接失败，正在重试... (${retryAttempt + 1}/${this.data.maxRetries})`,
        time: new Date().toLocaleTimeString(),
        isRetry: true
      }
      
      this.setData({
        messages: [...this.data.messages, retryMessage]
      })

      // 延迟重试
      setTimeout(() => {
        this.callChatAPI(this.data.messages[this.data.messages.length - 2].content, retryAttempt + 1)
      }, 2000)
    } else {
      // 重试次数用完，显示最终错误
      const finalErrorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: this.getUserFriendlyMessage(errorMessage),
        time: new Date().toLocaleTimeString()
      }
      
      this.setData({
        messages: [...this.data.messages, finalErrorMessage],
        retryCount: 0
      })

      // 显示重试按钮
      this.showRetryButton()
    }
  },

  // 获取错误信息
  getErrorMessage(err) {
    if (err.errMsg) {
      if (err.errMsg.includes('timeout')) {
        return '请求超时'
      } else if (err.errMsg.includes('fail')) {
        return '网络连接失败'
      }
    }
    return '网络连接失败，请检查网络设置'
  },

  // 获取用户友好的错误信息
  getUserFriendlyMessage(errorMessage) {
    if (errorMessage.includes('超时')) {
      return '抱歉，服务响应较慢。请稍后再试，或者检查网络连接。'
    } else if (errorMessage.includes('网络') || errorMessage.includes('连接')) {
      return '网络连接异常，请检查网络设置后重试。'
    } else if (errorMessage.includes('服务')) {
      return '服务暂时不可用，请稍后再试。'
    }
    return '抱歉，遇到了一些问题。请稍后再试。'
  },

  // 显示服务状态提示
  showServiceStatus(status, error) {
    let statusMessage = ''
    switch (status) {
      case 'failed':
        statusMessage = 'AI服务暂时不可用，已切换到基础客服模式'
        break
      case 'error':
        statusMessage = 'AI服务异常，已切换到基础客服模式'
        break
      case 'timeout':
        statusMessage = 'AI服务响应超时，已切换到基础客服模式'
        break
    }
    
    if (statusMessage) {
      wx.showToast({
        title: statusMessage,
        icon: 'none',
        duration: 3000
      })
    }
  },

  // 显示重试按钮
  showRetryButton() {
    wx.showModal({
      title: '连接失败',
      content: '是否要重试？',
      confirmText: '重试',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          this.retryLastMessage()
        }
      }
    })
  },

  // 重试上一条消息
  retryLastMessage() {
    const messages = this.data.messages
    const lastUserMessage = messages.findLast(msg => msg.type === 'user')
    
    if (lastUserMessage) {
      this.setData({ isLoading: true })
      this.callChatAPI(lastUserMessage.content, 0)
    }
  },

  // 页面卸载时取消请求
  onUnload() {
    if (this.requestTask) {
      this.requestTask.abort()
    }
  }
}) 