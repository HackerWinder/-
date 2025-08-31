// pages/aiChat/aiChat-preview.js
Page({
  data: {
    // 预览数据
  },

  onLoad: function (options) {
    console.log('AI智能客服预览页面加载完成');
  },

  onShow: function () {
    // 页面显示时的逻辑
  },

  // 网络检测按钮点击
  testNetwork: function() {
    wx.showToast({
      title: '网络检测功能',
      icon: 'info',
      duration: 2000
    });
  },

  // 清空聊天按钮点击
  clearChat: function() {
    wx.showToast({
      title: '清空聊天功能',
      icon: 'info',
      duration: 2000
    });
  },

  // 查看历史按钮点击
  showHistory: function() {
    wx.showToast({
      title: '查看历史功能',
      icon: 'info',
      duration: 2000
    });
  },

  // 快捷回复按钮点击
  sendQuickReply: function(e) {
    const reply = e.currentTarget.dataset.reply;
    wx.showToast({
      title: `快捷回复: ${reply}`,
      icon: 'success',
      duration: 2000
    });
  },

  // 发送消息
  sendMessage: function() {
    wx.showToast({
      title: '发送消息功能',
      icon: 'success',
      duration: 2000
    });
  }
}); 