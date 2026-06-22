// pages/album/album.js
Page({
  data: {
    photos: [
      /* cloud://xxx.xxx/album/photo1.jpg */
    ],
    animReady: false
  },

  onLoad() {
    setTimeout(() => { this.setData({ animReady: true }) }, 200)
  },

  previewImage(e) {
    const { index } = e.currentTarget.dataset
    wx.previewImage({
      current: this.data.photos[index],
      urls: this.data.photos
    })
  },

  onShareAppMessage() {
    return {
      title: '我们的婚礼相册',
      path: '/pages/album/album'
    }
  }
})