// pages/info/info.js
const app = getApp()
const util = require('../../utils/util.js')

Page({
  data: {
    couple: {}
  },

  onLoad() {
    this.setData({ couple: app.globalData.couple })
  },

  openMap() {
    const { latitude, longitude, venue, address } = this.data.couple
    util.openMap(latitude, longitude, venue, address)
  },

  makeCall() {
    util.makeCall(app.globalData.couple.phone)
  },

  onShareAppMessage() {
    return {
      title: app.globalData.couple.groom + ' & ' + app.globalData.couple.bride + ' 婚礼信息',
      path: '/pages/info/info'
    }
  }
})