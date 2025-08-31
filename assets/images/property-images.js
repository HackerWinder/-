// 楼盘图片数据配置
const propertyImages = {
  // 阳光花园楼盘轮播图
  'sunshine-garden': [
    'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600'
  ],
  
  // 翠湖庄园楼盘轮播图
  'cui-lake-manor': [
    'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600'
  ],
  
  // 城市之光楼盘轮播图
  'city-light': [
    'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
    'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600'
  ],
  
  // 海德公园楼盘图片
  'hyde-park': [
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3102.jpg',
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3103.jpg',
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3104.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21642.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3105.jpg'
  ],
  
  // 星河湾楼盘图片
  'galaxy-bay': [
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3103.jpg',
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3104.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21642.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3105.jpg',
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3106.jpg'
  ],
  
  // 海淀壹号院楼盘图片
  'haidian-no1': [
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3104.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21642.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3105.jpg',
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3106.jpg',
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3107.jpg'
  ],
  
  // 朝阳公园楼盘图片
  'chaoyang-park': [
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3100.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21641.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3101.jpg',
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3102.jpg',
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3103.jpg'
  ],
  
  // 望京SOHO楼盘图片
  'wangjing-soho': [
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3103.jpg',
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3104.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21642.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3105.jpg',
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3106.jpg'
  ],
  
  // 西二旗智汇园楼盘图片
  'xi-er-qi': [
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3103.jpg',
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3104.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21642.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3105.jpg',
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3106.jpg'
  ],
  
  // 通州运河湾楼盘图片
  'tongzhou-canal': [
    'https://img.freepik.com/free-photo/luxury-residential-building-exterior_1127-3103.jpg',
    'https://img.freepik.com/free-photo/modern-residential-building-with-glass-facade_1127-3104.jpg',
    'https://img.freepik.com/free-photo/luxury-house-real-estate-sale_1303-21642.jpg',
    'https://img.freepik.com/free-photo/beautiful-luxury-home-exterior_1127-3105.jpg',
    'https://img.freepik.com/free-photo/modern-architecture-building_1127-3106.jpg'
  ]
};

// 获取指定楼盘的图片
function getPropertyImages(propertyKey) {
  return propertyImages[propertyKey] || [];
}

// 获取所有楼盘图片
function getAllPropertyImages() {
  return propertyImages;
}

// 根据楼盘名称获取图片
function getImagesByPropertyName(propertyName) {
  const keyMap = {
    '阳光花园': 'sunshine-garden',
    '翠湖庄园': 'cui-lake-manor',
    '城市之光': 'city-light',
    '海德公园': 'hyde-park',
    '星河湾': 'galaxy-bay',
    '海淀壹号院': 'haidian-no1',
    '朝阳公园': 'chaoyang-park',
    '望京SOHO': 'wangjing-soho',
    '西二旗智汇园': 'xi-er-qi',
    '通州运河湾': 'tongzhou-canal'
  };
  
  const key = keyMap[propertyName];
  return key ? propertyImages[key] : [];
}

module.exports = {
  propertyImages,
  getPropertyImages,
  getAllPropertyImages,
  getImagesByPropertyName
}; 
 