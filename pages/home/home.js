// pages/home/home.js
Page({
  data: {
    companyName: '房地产企业',
    slogan: '专业服务，品质生活',
    features: [
      '专业团队',
      '优质房源',
      '贴心服务',
      '价格透明'
    ],
    contactInfo: {
      phone: '400-123-4567',
      address: '北京市朝阳区xxx大厦'
    }
  },
  
  onLoad() {
    console.log('home页面加载')
  },

  // 拨打电话
  makePhoneCall() {
    wx.makePhoneCall({
      phoneNumber: this.data.contactInfo.phone
    })
  },

  // 查看地址
  viewLocation() {
    // 这里可以集成地图API显示具体位置
    wx.showToast({
      title: '地址：' + this.data.contactInfo.address,
      icon: 'none',
      duration: 2000
    })
  },

  // 跳转到楼盘列表页面
  goToPropertyList() {
    wx.navigateTo({
      url: '/pages/propertyList/propertyList'
    })
  },

  // 跳转到AI聊天页面
  goToAiChat() {
    wx.navigateTo({
      url: '/pages/aiChat/aiChat'
    })
  }
}) 