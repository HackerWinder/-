// 楼盘列表页面逻辑
Page({
  data: {
    properties: [],
    loading: false,
    hasMore: true,
    page: 1,
    pageSize: 10,
    searchKeyword: '',
    activeFilter: 'all',
    filters: [
      { key: 'all', name: '全部' },
      { key: 'hot', name: '热门' },
      { key: 'new', name: '新房' },
      { key: 'second', name: '二手房' }
    ]
  },

  onLoad() {
    this.loadProperties();
  },

  onShow() {
    // 页面显示时刷新数据
    this.refreshData();
  },

  // 加载楼盘数据
  async loadProperties(refresh = false) {
    if (this.data.loading) return;

    try {
      this.setData({ loading: true });

      if (refresh) {
        this.setData({ page: 1, hasMore: true });
      }

      const response = await wx.request({
        url: 'http://localhost:3000/api/properties',
        method: 'GET',
        data: {
          page: this.data.page,
          pageSize: this.data.pageSize,
          status: this.data.activeFilter === 'all' ? '' : this.data.activeFilter,
          keyword: this.data.searchKeyword
        }
      });

      if (response.statusCode === 200 && response.data.success) {
        const newProperties = response.data.data || [];
        
        if (refresh) {
          this.setData({ properties: newProperties });
        } else {
          this.setData({ 
            properties: [...this.data.properties, ...newProperties] 
          });
        }

        this.setData({ 
          hasMore: newProperties.length === this.data.pageSize,
          page: this.data.page + 1
        });
      } else {
        wx.showToast({
          title: '加载失败',
          icon: 'error'
        });
      }
    } catch (error) {
      console.error('加载楼盘数据失败:', error);
      wx.showToast({
        title: '网络错误',
        icon: 'error'
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  // 刷新数据
  refreshData() {
    this.loadProperties(true);
  },

  // 搜索楼盘
  onSearch(e) {
    const keyword = e.detail.value;
    this.setData({ searchKeyword: keyword });
    this.debounceSearch(keyword);
  },

  // 防抖搜索
  debounceSearch: null,

  // 搜索输入
  onSearchInput(e) {
    const keyword = e.detail.value;
    this.setData({ searchKeyword: keyword });
    
    // 清除之前的定时器
    if (this.debounceSearch) {
      clearTimeout(this.debounceSearch);
    }
    
    // 设置新的定时器
    this.debounceSearch = setTimeout(() => {
      this.loadProperties(true);
    }, 500);
  },

  // 切换筛选器
  onFilterChange(e) {
    const filter = e.currentTarget.dataset.filter;
    this.setData({ activeFilter: filter });
    this.loadProperties(true);
  },

  // 点击楼盘卡片
  onPropertyTap(e) {
    const propertyId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/propertyDetail/propertyDetail?id=${propertyId}`
    });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.refreshData();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadProperties();
    }
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '精选楼盘推荐',
      path: '/pages/propertyList/propertyList'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '精选楼盘推荐'
    };
  }
}); 