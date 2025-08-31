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
      showCancel: false,
      confirmText: '去登录'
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
        // 这里可以上传到服务器，暂时保存到本地
        this.setData({
          'userInfo.avatar': tempFilePath
        });
        wx.setStorageSync('userInfo', this.data.userInfo);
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
      placeholderText: '请输入姓名',
      success: (res) => {
        if (res.confirm && res.content) {
          this.setData({
            'userInfo.name': res.content
          });
          wx.setStorageSync('userInfo', this.data.userInfo);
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
      placeholderText: '请输入手机号',
      success: (res) => {
        if (res.confirm && res.content) {
          // 简单的手机号验证
          if (/^1[3-9]\d{9}$/.test(res.content)) {
            this.setData({
              'userInfo.phone': res.content
            });
            wx.setStorageSync('userInfo', this.data.userInfo);
            wx.showToast({
              title: '手机号更新成功',
              icon: 'success'
            });
          } else {
            wx.showToast({
              title: '请输入正确的手机号',
              icon: 'error'
            });
          }
        }
      }
    });
  },

  // 跳转到我的收藏
  goToMyCollections() {
    wx.navigateTo({
      url: '/pages/collections/collections'
    });
  },

  // 跳转到我的预约
  goToMyAppointments() {
    wx.navigateTo({
      url: '/pages/appointments/appointments'
    });
  },

  // 跳转到浏览记录
  goToMyHistory() {
    wx.navigateTo({
      url: '/pages/history/history'
    });
  },

  // 跳转到消息中心
  goToMessages() {
    wx.navigateTo({
      url: '/pages/messages/messages'
    });
  },

  // 联系客服
  contactService() {
    wx.navigateTo({
      url: '/pages/aiChat/aiChat'
    });
  },

  // 关于我们
  aboutUs() {
    wx.showModal({
      title: '关于我们',
      content: '智慧房产小程序 v1.0.0\n\n专业的房地产信息服务平台，为您提供最新的楼盘信息、智能客服咨询等服务。',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 设置
  goToSettings() {
    wx.showActionSheet({
      itemList: ['清除缓存', '意见反馈', '检查更新'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.clearCache();
            break;
          case 1:
            this.feedback();
            break;
          case 2:
            this.checkUpdate();
            break;
        }
      }
    });
  },

  // 清除缓存
  clearCache() {
    wx.showModal({
      title: '清除缓存',
      content: '确定要清除所有缓存数据吗？',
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

  // 意见反馈
  feedback() {
    wx.showModal({
      title: '意见反馈',
      content: '如有问题或建议，请联系客服：\n400-123-4567',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 检查更新
  checkUpdate() {
    const updateManager = wx.getUpdateManager();
    updateManager.onCheckForUpdate((res) => {
      if (res.hasUpdate) {
        wx.showModal({
          title: '发现新版本',
          content: '是否立即重启应用？',
          success: (res) => {
            if (res.confirm) {
              updateManager.applyUpdate();
            }
          }
        });
      } else {
        wx.showToast({
          title: '已是最新版本',
          icon: 'success'
        });
      }
    });
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          this.setData({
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
            }
          });
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          });
        }
      }
    });
  }
}); 