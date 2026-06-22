// pages/index/index.js
const util = require('../../utils/util.js')
const app = getApp()

Page({
  data: {
    couple: {},
    countdown: 0,
    dateText: '',
    isPlaying: false,
    swiperImages: [],
    splashVisible: true,
    splashFadeOut: false,
    contentVisible: false
  },

  onLoad() {
    const { couple } = app.globalData
    this.setData({
      couple,
      countdown: util.daysUntil(couple.date),
      dateText: util.formatDateCN(couple.date),
      swiperImages: [
        /* cloud://xxx.xxx/cover1.jpg */
      ]
    })

    // 开屏动画：2s 后淡出
    setTimeout(() => {
      this.setData({ splashFadeOut: true })
    }, 2200)

    // 0.3s 后再显示内容（等待 splash 淡出完成）
    setTimeout(() => {
      this.setData({ splashVisible: false, contentVisible: true })
    }, 2800)
  },

  onShow() {
    if (!this.data.splashVisible) {
      const days = util.daysUntil(app.globalData.couple.date)
      if (days !== this.data.countdown) {
        this.setData({ countdown: days })
      }
    }
  },

  toggleMusic() {
    const bgMusic = wx.getBackgroundAudioManager()
    if (this.data.isPlaying) {
      bgMusic.pause()
      this.setData({ isPlaying: false })
    } else {
      const { music } = app.globalData
      if (music.src) {
        bgMusic.title = music.title
        bgMusic.src = music.src
        bgMusic.play()
        this.setData({ isPlaying: true })
      } else {
        wx.showToast({ title: '请先设置背景音乐', icon: 'none' })
      }
    }
  },

  makeCall() {
    util.makeCall(app.globalData.couple.phone)
  },

  goTo(e) {
    const { page } = e.currentTarget.dataset
    wx.navigateTo({ url: '/pages/' + page + '/' + page })
  }
})