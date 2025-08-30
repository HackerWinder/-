// pages/propertyList/propertyList.js
Page({
  data: {
    searchKeyword: '',
    currentFilter: 'all',
    currentSort: 'default',
    sortOrder: 'desc',
    propertyList: [],
    loading: false,
    refreshing: false,
    hasMore: true,
    page: 1,
    pageSize: 10,
    
    // 筛选选项
    filterTabs: [
      { key: 'all', label: '全部' },
      { key: 'residential', label: '住宅' },
      { key: 'commercial', label: '商业' },
      { key: 'luxury', label: '豪宅' },
      { key: 'investment', label: '投资' }
    ],
    
    // 模拟楼盘数据
    mockProperties: [
      {
        id: 1,
        name: '阳光花园',
        location: '朝阳区 CBD商圈',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
        tags: ['精装修', '地铁房', '学区房'],
        layout: '2室2厅',
        area: '89',
        floor: '15/32',
        price: '580',
        status: 'hot',
        isCollected: false
      },
      {
        id: 2,
        name: '翠湖庄园',
        location: '海淀区 中关村',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        tags: ['湖景房', '大户型', '品质社区'],
        layout: '3室2厅',
        area: '120',
        floor: '8/18',
        price: '850',
        status: 'normal',
        isCollected: true
      },
      {
        id: 3,
        name: '城市之光',
        location: '西城区 金融街',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
        tags: ['地铁房', '商业配套', '投资价值'],
        layout: '1室1厅',
        area: '65',
        floor: '12/25',
        price: '720',
        status: 'hot',
        isCollected: false
      },
      {
        id: 4,
        name: '海德公园',
        location: '东城区 王府井',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
        tags: ['精装修', '商圈房', '交通便利'],
        layout: '2室1厅',
        area: '78',
        floor: '6/20',
        price: '680',
        status: 'normal',
        isCollected: false
      },
      {
        id: 5,
        name: '星河湾',
        location: '丰台区 丽泽商务区',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        tags: ['商务区', '精装修', '投资首选'],
        layout: '3室2厅',
        area: '110',
        floor: '18/30',
        price: '780',
        status: 'hot',
        isCollected: false
      }
    ]
  },

  onLoad(options) {
    console.log('楼盘列表页面加载', options);
    
    // 处理页面参数
    if (options.keyword) {
      this.setData({ searchKeyword: options.keyword });
    }
    if (options.type) {
      this.setData({ currentFilter: options.type });
    }
    if (options.sort) {
      this.setData({ currentSort: options.sort });
    }
    
    this.loadProperties();
  },

  onShow() {
    // 页面显示时刷新数据
    this.refreshData();
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value });
  },

  // 搜索确认
  onSearch(e) {
    const keyword = e.detail.value || this.data.searchKeyword;
    if (keyword.trim()) {
      this.setData({ 
        searchKeyword: keyword,
        page: 1,
        propertyList: []
      });
      this.loadProperties();
    }
  },

  // 筛选变化
  onFilterChange(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ 
      currentFilter: key,
      page: 1,
      propertyList: []
    });
    this.loadProperties();
  },

  // 排序变化
  onSortChange(e) {
    const sort = e.currentTarget.dataset.sort;
    let sortOrder = this.data.sortOrder;
    
    if (sort === this.data.currentSort) {
      // 如果点击的是当前排序，则切换排序方向
      sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      // 如果是新的排序字段，默认降序
      sortOrder = 'desc';
    }
    
    this.setData({ 
      currentSort: sort,
      sortOrder: sortOrder,
      page: 1,
      propertyList: []
    });
    this.loadProperties();
  },

  // 加载楼盘数据
  loadProperties() {
    if (this.data.loading || !this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    // 模拟API调用延迟
    setTimeout(() => {
      let filteredList = this.filterProperties();
      let sortedList = this.sortProperties(filteredList);
      
      // 分页处理
      const start = (this.data.page - 1) * this.data.pageSize;
      const end = start + this.data.pageSize;
      const pageData = sortedList.slice(start, end);
      
      if (this.data.page === 1) {
        this.setData({ propertyList: pageData });
      } else {
        this.setData({ 
          propertyList: [...this.data.propertyList, ...pageData]
        });
      }
      
      this.setData({ 
        loading: false,
        hasMore: end < sortedList.length,
        page: this.data.page + 1
      });
    }, 1000);
  },

  // 筛选楼盘
  filterProperties() {
    let list = [...this.data.mockProperties];
    
    // 关键词筛选
    if (this.data.searchKeyword) {
      const keyword = this.data.searchKeyword.toLowerCase();
      list = list.filter(item => 
        item.name.toLowerCase().includes(keyword) ||
        item.location.toLowerCase().includes(keyword) ||
        item.tags.some(tag => tag.toLowerCase().includes(keyword))
      );
    }
    
    // 类型筛选
    if (this.data.currentFilter !== 'all') {
      // 这里可以根据实际业务逻辑进行筛选
      // 目前简单返回所有数据
    }
    
    return list;
  },

  // 排序楼盘
  sortProperties(list) {
    const { currentSort, sortOrder } = this.data;
    
    switch (currentSort) {
      case 'price':
        return list.sort((a, b) => {
          const priceA = parseFloat(a.price);
          const priceB = parseFloat(b.price);
          return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
        });
      case 'area':
        return list.sort((a, b) => {
          const areaA = parseFloat(a.area);
          const areaB = parseFloat(b.area);
          return sortOrder === 'asc' ? areaA - areaB : areaB - areaA;
        });
      case 'time':
        return list.sort((a, b) => {
          return sortOrder === 'asc' ? a.id - b.id : b.id - a.id;
        });
      default:
        return list;
    }
  },

  // 加载更多
  onLoadMore() {
    this.loadProperties();
  },

  // 下拉刷新
  onRefresh() {
    this.setData({ 
      refreshing: true,
      page: 1,
      hasMore: true
    });
    
    setTimeout(() => {
      this.loadProperties();
      this.setData({ refreshing: false });
    }, 1000);
  },

  // 跳转到详情页
  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/propertyDetail/propertyDetail?id=${id}`
    });
  },

  // 切换收藏状态
  toggleCollect(e) {
    const id = e.currentTarget.dataset.id;
    const propertyList = this.data.propertyList.map(item => {
      if (item.id === id) {
        return { ...item, isCollected: !item.isCollected };
      }
      return item;
    });
    
    this.setData({ propertyList });
    
    // 显示提示
    const isCollected = propertyList.find(item => item.id === id).isCollected;
    wx.showToast({
      title: isCollected ? '已收藏' : '已取消收藏',
      icon: 'success'
    });
  },

  // 联系销售
  contactSales(e) {
    const id = e.currentTarget.dataset.id;
    const property = this.data.propertyList.find(item => item.id === id);
    
    wx.showActionSheet({
      itemList: ['拨打电话', '发送消息', '预约看房'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            wx.makePhoneCall({
              phoneNumber: '400-888-8888'
            });
            break;
          case 1:
            wx.navigateTo({
              url: `/pages/aiChat/aiChat?propertyId=${id}`
            });
            break;
          case 2:
            wx.showToast({
              title: '预约功能开发中',
              icon: 'none'
            });
            break;
        }
      }
    });
  },

  // 刷新数据
  refreshData() {
    this.setData({ 
      page: 1,
      hasMore: true,
      propertyList: []
    });
    this.loadProperties();
  }
}); 