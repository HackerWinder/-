// pages/my/my.js
Page({
  data: {
    userInfo: {
      name: '',
      phone: '',
      avatar: '',
      isLoggedIn: false
    },
    userStats: {
      collections: 0,
      appointments: 0,
      history: 0,
      unreadMessages: 0
    },
    appVersion: '1.0.0'
  },

  onLoad() {
    console.log('我的页面加载');
    this.loadUserInfo();
    this.loadUserStats();
  },

  onShow() {
    // 页面显示时刷新数据
    this.loadUserInfo();
    this.loadUserStats();
  },

  // 加载用户信息
  loadUserInfo() {
    // 从本地存储获取用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        userInfo: {
          ...userInfo,
          isLoggedIn: true
        }
      });
    } else {
      // 模拟未登录状态
      this.setData({
        userInfo: {
          name: '',
          phone: '',
          avatar: '',
          isLoggedIn: false
        }
      });
    }
  },

  // 加载用户统计
  loadUserStats() {
    // 从本地存储获取统计数据
    const collections = wx.getStorageSync('collections') || [];
    const appointments = wx.getStorageSync('appointments') || [];
    const history = wx.getStorageSync('browseHistory') || [];
    
    this.setData({
      userStats: {
        collections: collections.length,
        appointments: appointments.length,
        history: history.length,
        unreadMessages: Math.floor(Math.random() * 5) // 模拟未读消息数
      }
    });
  },

  // 编辑个人资料
  editProfile() {
    if (!this.data.userInfo.isLoggedIn) {
      this.showLoginModal();
      return;
    }
    
    wx.showActionSheet({
      itemList: ['修改头像', '修改姓名', '修改手机号'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.changeAvatar();
            break;
          case 1:
            this.changeName();
            break;
          case 2:
            this.changePhone();
            break;
        }
      }
    });
  },

  // 显示登录弹窗
  showLoginModal() {
    wx.showModal({
      title: '提示',
      content: '请先登录后再操作',
      confirmText: '去登录',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          this.goToLogin();
        }
      }
    });
  },

  // 去登录
  goToLogin() {
    wx.showToast({
      title: '登录功能开发中',
      icon: 'none'
    });
  },

  // 修改头像
  changeAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        
        // 这里应该上传图片到服务器
        // 目前直接更新本地数据
        const userInfo = { ...this.data.userInfo, avatar: tempFilePath };
        this.setData({ userInfo });
        wx.setStorageSync('userInfo', userInfo);
        
        wx.showToast({
          title: '头像更新成功',
          icon: 'success'
        });
      }
    });
  },

  // 修改姓名
  changeName() {
    wx.showModal({
      title: '修改姓名',
      editable: true,
      placeholderText: '请输入新的姓名',
      success: (res) => {
        if (res.confirm && res.content) {
          const userInfo = { ...this.data.userInfo, name: res.content };
          this.setData({ userInfo });
          wx.setStorageSync('userInfo', userInfo);
          
          wx.showToast({
            title: '姓名更新成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 修改手机号
  changePhone() {
    wx.showModal({
      title: '修改手机号',
      editable: true,
      placeholderText: '请输入新的手机号',
      success: (res) => {
        if (res.confirm && res.content) {
          const userInfo = { ...this.data.userInfo, phone: res.content };
          this.setData({ userInfo });
          wx.setStorageSync('userInfo', userInfo);
          
          wx.showToast({
            title: '手机号更新成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 我的收藏
  goToMyCollections() {
    if (!this.data.userInfo.isLoggedIn) {
      this.showLoginModal();
      return;
    }
    
    wx.showToast({
      title: '收藏功能开发中',
      icon: 'none'
    });
  },

  // 看房预约
  goToMyAppointments() {
    if (!this.data.userInfo.isLoggedIn) {
      this.showLoginModal();
      return;
    }
    
    wx.showToast({
      title: '预约功能开发中',
      icon: 'none'
    });
  },

  // 浏览记录
  goToMyHistory() {
    if (!this.data.userInfo.isLoggedIn) {
      this.showLoginModal();
      return;
    }
    
    wx.showToast({
      title: '浏览记录功能开发中',
      icon: 'none'
    });
  },

  // 我的消息
  goToMyMessages() {
    if (!this.data.userInfo.isLoggedIn) {
      this.showLoginModal();
      return;
    }
    
    wx.showToast({
      title: '消息功能开发中',
      icon: 'none'
    });
  },

  // 客服中心
  goToCustomerService() {
    wx.navigateTo({
      url: '/pages/aiChat/aiChat'
    });
  },

  // 意见反馈
  goToFeedback() {
    wx.showModal({
      title: '意见反馈',
      editable: true,
      placeholderText: '请输入您的意见或建议',
      success: (res) => {
        if (res.confirm && res.content) {
          wx.showToast({
            title: '感谢您的反馈',
            icon: 'success'
          });
        }
      }
    });
  },

  // 关于我们
  goToAbout() {
    wx.showModal({
      title: '关于智慧房产',
      content: '智慧房产是一款专业的房地产信息服务平台，致力于为用户提供优质的房产信息和智能化的购房服务。\n\n版本：v1.0.0\n开发团队：智慧房产团队\n联系方式：400-888-8888',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 设置
  goToSettings() {
    wx.showActionSheet({
      itemList: ['通知设置', '隐私设置', '语言设置'],
      success: (res) => {
        wx.showToast({
          title: '设置功能开发中',
          icon: 'none'
        });
      }
    });
  },

  // 清除缓存
  clearCache() {
    wx.showModal({
      title: '清除缓存',
      content: '确定要清除所有缓存数据吗？这将删除您的浏览记录、收藏等数据。',
      confirmText: '确定清除',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          this.loadUserInfo();
          this.loadUserStats();
          
          wx.showToast({
            title: '缓存清除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 智能推荐
  goToPropertyRecommend() {
    wx.showToast({
      title: '智能推荐功能开发中',
      icon: 'none'
    });
  },

  // 价格分析
  goToPriceAnalysis() {
    wx.showToast({
      title: '价格分析功能开发中',
      icon: 'none'
    });
  },

  // 区域对比
  goToAreaComparison() {
    wx.showToast({
      title: '区域对比功能开发中',
      icon: 'none'
    });
  },

  // 投资指南
  goToInvestmentGuide() {
    wx.showToast({
      title: '投资指南功能开发中',
      icon: 'none'
    });
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          // 清除用户信息
          wx.removeStorageSync('userInfo');
          this.loadUserInfo();
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          });
        }
      }
    });
  }
}); 