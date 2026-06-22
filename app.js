// app.js
App({
  onLaunch() {
    const systemInfo = wx.getSystemInfoSync()
    this.globalData.statusBarHeight = systemInfo.statusBarHeight
    this.globalData.screenWidth = systemInfo.screenWidth
  },

  globalData: {
    // 部署后把这里改成云托管分配的公网域名
    apiBase: 'https://你的云托管域名',
    // 新人信息 —— 修改这里即可
    couple: {
      groom: '新郎名',
      bride: '新娘名',
      date: '2026-10-01',
      lunar: '农历八月二十',
      time: '11:00',
      venue: 'XX酒店 宴会厅',
      address: 'XX市XX区XX路XX号',
      latitude: 39.9042,
      longitude: 116.4074,
      phone: '13800000000'
    },
    // 背景音乐（上传到云托管后可配）
    music: {
      src: '',
      title: '婚礼进行曲'
    },
    statusBarHeight: 0,
    screenWidth: 375
  }
})
