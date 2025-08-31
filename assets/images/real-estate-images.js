// 真实楼盘图片数据配置
const realEstateImages = {
  // 阳光花园楼盘图片 - 真实楼盘外观
  'sunshine-garden': {
    name: '阳光花园',
    location: '朝阳区 CBD商圈',
    buildingImages: [
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600'
    ],
    layoutPlans: [
      {
        id: 1,
        name: 'A户型 - 2室2厅1卫',
        area: '89',
        price: '516',
        image: 'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '南北通透，采光良好，适合小家庭居住',
        features: ['主卧朝南', '客厅带阳台', '厨房U型设计', '卫生间干湿分离']
      },
      {
        id: 2,
        name: 'B户型 - 3室2厅2卫',
        area: '120',
        price: '696',
        image: 'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '三室设计，主卧带独立卫生间，适合三代同堂',
        features: ['主卧套房设计', '次卧朝南', '餐厅独立', '双卫生间']
      },
      {
        id: 3,
        name: 'C户型 - 4室2厅2卫',
        area: '150',
        price: '870',
        image: 'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '四室大户型，双主卧设计，适合大家庭',
        features: ['双主卧设计', '书房独立', '客厅挑高', '厨房带岛台']
      }
    ]
  },
  
  // 翠湖庄园楼盘图片 - 真实楼盘外观
  'cui-lake-manor': {
    name: '翠湖庄园',
    location: '海淀区 中关村',
    buildingImages: [
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600'
    ],
    layoutPlans: [
      {
        id: 1,
        name: 'A户型 - 2室2厅1卫',
        area: '85',
        price: '680',
        image: 'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '湖景房，视野开阔，精装修交付',
        features: ['湖景视野', '主卧朝湖', '客厅带湖景阳台', '精装修交付']
      },
      {
        id: 2,
        name: 'B户型 - 3室2厅2卫',
        area: '120',
        price: '850',
        image: 'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '大户型设计，主卧带阳台，湖景视野',
        features: ['主卧湖景阳台', '次卧朝南', '餐厅湖景', '双卫生间']
      },
      {
        id: 3,
        name: 'C户型 - 4室2厅2卫',
        area: '160',
        price: '1100',
        image: 'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '豪华四室，双主卧，湖景阳台',
        features: ['双主卧湖景', '书房湖景', '客厅挑高', '厨房岛台']
      }
    ]
  },
  
  // 城市之光楼盘图片 - 真实楼盘外观
  'city-light': {
    name: '城市之光',
    location: '西城区 金融街',
    buildingImages: [
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600'
    ],
    layoutPlans: [
      {
        id: 1,
        name: 'A户型 - 1室1厅1卫',
        area: '65',
        price: '720',
        image: 'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '小户型设计，投资首选，租金回报率高',
        features: ['紧凑设计', '功能齐全', '投资价值高', '租金回报好']
      },
      {
        id: 2,
        name: 'B户型 - 2室1厅1卫',
        area: '85',
        price: '850',
        image: 'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
        description: '两室设计，适合年轻白领，交通便利',
        features: ['两室设计', '主卧朝南', '客厅方正', '交通便利']
      }
    ]
  }
};

// 获取指定楼盘的完整信息
function getPropertyInfo(propertyKey) {
  return realEstateImages[propertyKey] || null;
}

// 获取指定楼盘的建筑图片
function getBuildingImages(propertyKey) {
  const property = realEstateImages[propertyKey];
  return property ? property.buildingImages : [];
}

// 获取指定楼盘的户型图
function getLayoutPlans(propertyKey) {
  const property = realEstateImages[propertyKey];
  return property ? property.layoutPlans : [];
}

// 根据楼盘名称获取信息
function getPropertyInfoByName(propertyName) {
  const keyMap = {
    '阳光花园': 'sunshine-garden',
    '翠湖庄园': 'cui-lake-manor',
    '城市之光': 'city-light'
  };
  
  const key = keyMap[propertyName];
  return key ? realEstateImages[key] : null;
}

// 获取所有楼盘信息
function getAllProperties() {
  return realEstateImages;
}

module.exports = {
  realEstateImages,
  getPropertyInfo,
  getBuildingImages,
  getLayoutPlans,
  getPropertyInfoByName,
  getAllProperties
}; 