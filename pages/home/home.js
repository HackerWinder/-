// pages/home/home.js
Page({
  data: {
    // 轮播图数据
    banners: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=400&fit=crop',
        title: '🏠 精选豪宅',
        subtitle: '品质生活，从这里开始'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=400&fit=crop',
        title: '🌆 城市中心',
        subtitle: '繁华地段，投资首选'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=400&fit=crop',
        title: '🏘️ 宜居社区',
        subtitle: '温馨家园，幸福生活'
      }
    ],
    
    // 快捷功能
    quickActions: [
      {
        id: 1,
        icon: '🏠',
        text: '看房预约',
        action: 'appointment'
      },
      {
        id: 2,
        icon: '💰',
        text: '价格查询',
        action: 'price'
      },
      {
        id: 3,
        icon: '📍',
        text: '周边配套',
        action: 'facilities'
      },
      {
        id: 4,
        icon: '📞',
        text: '联系销售',
        action: 'contact'
      }
    ],
    
    // 热门楼盘
    hotProperties: [
      {
        id: 1,
        name: '阳光花园',
        location: '朝阳区 CBD商圈',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
        tags: ['精装修', '地铁房', '学区房'],
        price: '580'
      },
      {
        id: 2,
        name: '翠湖庄园',
        location: '海淀区 中关村',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        tags: ['湖景房', '大户型', '品质社区'],
        price: '850'
      },
      {
        id: 3,
        name: '城市之光',
        location: '西城区 金融街',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
        tags: ['地铁房', '商业配套', '投资价值'],
        price: '720'
      }
    ],
    
    // 公司信息
    companyInfo: {
      name: '智慧房产集团',
      slogan: '专业服务，诚信经营，让每个人都能找到理想的家',
      stats: {
        properties: '156',
        customers: '2.8万+',
        years: '15'
      }
    }
  },

  onLoad() {
    console.log('首页加载完成');
  },

  // 搜索输入
  onSearchInput(e) {
    const value = e.detail.value;
    console.log('搜索输入:', value);
  },

  // 搜索确认
  onSearch(e) {
    const value = e.detail.value;
    if (value.trim()) {
      wx.navigateTo({
        url: `/pages/propertyList/propertyList?keyword=${encodeURIComponent(value)}`
      });
    }
  },

  // 轮播图点击
  onBannerTap(e) {
    const item = e.currentTarget.dataset.item;
    console.log('轮播图点击:', item);
    
    // 根据轮播图类型跳转到不同页面
    if (item.id === 1) {
      wx.navigateTo({
        url: '/pages/propertyList/propertyList?type=luxury'
      });
    } else if (item.id === 2) {
      wx.navigateTo({
        url: '/pages/propertyList/propertyList?type=investment'
      });
    } else {
      wx.navigateTo({
        url: '/pages/propertyList/propertyList?type=residential'
      });
    }
  },

  // 快捷功能点击
  onActionTap(e) {
    const action = e.currentTarget.dataset.action;
    console.log('快捷功能点击:', action);
    
    switch (action.action) {
      case 'appointment':
        wx.showToast({
          title: '预约功能开发中',
          icon: 'none'
        });
        break;
      case 'price':
        wx.navigateTo({
          url: '/pages/propertyList/propertyList?sort=price'
        });
        break;
      case 'facilities':
        wx.showToast({
          title: '周边配套功能开发中',
          icon: 'none'
        });
        break;
      case 'contact':
        wx.makePhoneCall({
          phoneNumber: '400-888-8888'
        });
        break;
    }
  },

  // 测试按钮点击
  onTestTap() {
    console.log('测试按钮被点击');
    wx.showToast({
      title: '样式测试成功！',
      icon: 'success',
      duration: 2000
    });
  },

  // 跳转到楼盘列表
  goToPropertyList() {
    wx.switchTab({
      url: '/pages/propertyList/propertyList'
    });
  },

  // 跳转到楼盘详情
  goToPropertyDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/propertyDetail/propertyDetail?id=${id}`
    });
  },

  // 跳转到AI客服
  goToAiChat() {
    wx.switchTab({
      url: '/pages/aiChat/aiChat'
    });
  }
}); 