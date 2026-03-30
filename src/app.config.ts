export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/my/index'
  ],
    tabBar: {
    color: '#666666',
    selectedColor: '#f00',  // 选中时的颜色
    backgroundColor: '#ffffff', // 背景颜色
    borderStyle: 'black', // 上边框颜色
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: '', // 未选中图标路径
        selectedIconPath: '', // 选中时图标路径
      },
      {
        pagePath: 'pages/my/index',
        text: '我的',
        iconPath: '', // 未选中图标路径
        selectedIconPath: '', // 选中时图标路径
      },
      // 其他 Tab 项...
    ],
  },

  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  }
})
