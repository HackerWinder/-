// pages/propertyDetail/propertyDetail.js
Page({
  data: {
    propertyId: null,
    property: {
      id: 1,
      name: '阳光花园',
      location: '朝阳区 CBD商圈',
      distance: '距地铁500m',
      status: 'hot',
      price: '580',
      totalPrice: '516',
      tags: ['精装修', '地铁房', '学区房', '商圈房'],
      layout: '2室2厅',
      area: '89',
      floor: '15/32',
      orientation: '南北通透',
      decoration: '精装修',
      propertyRight: '70年',
      isCollected: false,
      images: [
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=500&fit=crop'
      ],
      transport: [
        { type: 'subway', icon: '🚇', name: '地铁1号线', distance: '500m' },
        { type: 'bus', icon: '🚌', name: '公交站', distance: '200m' },
        { type: 'parking', icon: '🅿️', name: '地下车库', distance: '0m' }
      ],
      education: [
        { name: '朝阳实验小学', distance: '800m' },
        { name: '朝阳中学', distance: '1.2km' },
        { name: '北京工业大学', distance: '2.5km' }
      ],
      commercial: [
        { name: '万达广场', distance: '1km' },
        { name: '家乐福超市', distance: '500m' },
        { name: '星巴克咖啡', distance: '300m' }
      ],
      description: '阳光花园位于朝阳区CBD商圈核心位置，交通便利，配套完善。小区环境优美，绿化率高，是理想的居住选择。周边有地铁1号线、多条公交线路，出行十分方便。小区内设有健身设施、儿童游乐场等休闲场所，为业主提供舒适的生活环境。',
      layouts: [
        {
          id: 1,
          name: 'A户型',
          area: '89',
          price: '516',
          image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
        },
        {
          id: 2,
          name: 'B户型',
          area: '120',
          price: '696',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
        },
        {
          id: 3,
          name: 'C户型',
          area: '150',
          price: '870',
          image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop'
        }
      ]
    }
  },

  onLoad(options) {
    console.log('楼盘详情页面加载', options);
    
    if (options.id) {
      this.setData({ propertyId: options.id });
      this.loadPropertyDetail(options.id);
    }
  },

  onShow() {
    // 页面显示时检查收藏状态
    this.checkCollectionStatus();
  },

  // 加载楼盘详情
  loadPropertyDetail(id) {
    // 这里应该调用API获取楼盘详情
    // 目前使用模拟数据
    console.log('加载楼盘详情:', id);
    
    // 模拟API调用延迟
    wx.showLoading({
      title: '加载中...'
    });
    
    setTimeout(() => {
      wx.hideLoading();
      // 数据已经在data中，无需额外设置
    }, 1000);
  },

  // 检查收藏状态
  checkCollectionStatus() {
    // 这里应该从本地存储或服务器获取收藏状态
    const isCollected = wx.getStorageSync(`property_${this.data.propertyId}_collected`) || false;
    this.setData({
      'property.isCollected': isCollected
    });
  },

  // 预览图片
  previewImage(e) {
    const current = e.currentTarget.dataset.url;
    const urls = this.data.property.images;
    
    wx.previewImage({
      current: current,
      urls: urls
    });
  },

  // 查看户型图
  viewLayout(e) {
    const layout = e.currentTarget.dataset.layout;
    
    wx.previewImage({
      current: layout.image,
      urls: [layout.image]
    });
  },

  // 切换收藏状态
  toggleCollect() {
    const isCollected = !this.data.property.isCollected;
    
    this.setData({
      'property.isCollected': isCollected
    });
    
    // 保存到本地存储
    wx.setStorageSync(`property_${this.data.propertyId}_collected`, isCollected);
    
    // 显示提示
    wx.showToast({
      title: isCollected ? '已收藏' : '已取消收藏',
      icon: 'success'
    });
  },

  // 分享楼盘
  shareProperty() {
    wx.showActionSheet({
      itemList: ['分享给朋友', '生成海报', '复制链接'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            wx.showToast({
              title: '分享功能开发中',
              icon: 'none'
            });
            break;
          case 1:
            wx.showToast({
              title: '海报功能开发中',
              icon: 'none'
            });
            break;
          case 2:
            wx.setClipboardData({
              data: `https://example.com/property/${this.data.propertyId}`,
              success: () => {
                wx.showToast({
                  title: '链接已复制',
                  icon: 'success'
                });
              }
            });
            break;
        }
      }
    });
  },

  // 联系销售
  contactSales() {
    wx.showActionSheet({
      itemList: ['拨打电话', '发送消息', '在线咨询'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            wx.makePhoneCall({
              phoneNumber: '400-888-8888'
            });
            break;
          case 1:
            wx.navigateTo({
              url: `/pages/aiChat/aiChat?propertyId=${this.data.propertyId}`
            });
            break;
          case 2:
            wx.navigateTo({
              url: `/pages/aiChat/aiChat?propertyId=${this.data.propertyId}`
            });
            break;
        }
      }
    });
  },

  // 预约看房
  makeAppointment() {
    wx.showModal({
      title: '预约看房',
      content: '确定要预约看房吗？我们的销售顾问会尽快联系您。',
      confirmText: '确定预约',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          // 这里应该调用预约API
          wx.showToast({
            title: '预约成功',
            icon: 'success'
          });
          
          // 延迟跳转到预约确认页面
          setTimeout(() => {
            wx.showToast({
              title: '预约功能开发中',
              icon: 'none'
            });
          }, 1500);
        }
      }
    });
  },

  // 页面分享
  onShareAppMessage() {
    const property = this.data.property;
    return {
      title: `${property.name} - ${property.location}`,
      path: `/pages/propertyDetail/propertyDetail?id=${this.data.propertyId}`,
      imageUrl: property.images[0]
    };
  },

  // 页面分享到朋友圈
  onShareTimeline() {
    const property = this.data.property;
    return {
      title: `${property.name} - ${property.location}`,
      imageUrl: property.images[0]
    };
  }
}); 