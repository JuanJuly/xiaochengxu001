// pages/rsvp/rsvp.js
const app = getApp()

Page({
  data: {
    name: '',
    phone: '',
    attendees: 1,
    status: 'going',
    dietary: '',
    submitting: false
  },

  inputName(e) {
    this.setData({ name: e.detail.value })
  },

  inputPhone(e) {
    this.setData({ phone: e.detail.value })
  },

  inputDietary(e) {
    this.setData({ dietary: e.detail.value })
  },

  minusAttendees() {
    if (this.data.attendees > 1) {
      this.setData({ attendees: this.data.attendees - 1 })
    }
  },

  plusAttendees() {
    if (this.data.attendees < 10) {
      this.setData({ attendees: this.data.attendees + 1 })
    }
  },

  selectStatus(e) {
    this.setData({ status: e.currentTarget.dataset.status })
  },

  // 提交回执
  submitRSVP() {
    const { name, phone, attendees, status, dietary } = this.data

    if (!name.trim()) {
      wx.showToast({ title: '请填写您的姓名', icon: 'none' })
      return
    }
    if (!/^1[3-9]\d{9}$/.test(phone.trim())) {
      wx.showToast({ title: '请填写正确的手机号', icon: 'none' })
      return
    }

    this.setData({ submitting: true })

    wx.request({
      url: app.globalData.apiBase + '/api/rsvp',
      method: 'POST',
      header: { 'Content-Type': 'application/json' },
      data: {
        name: name.trim(),
        phone: phone.trim(),
        attendees,
        status,
        dietary: dietary.trim()
      },
      success: () => {
        wx.showToast({ title: '提交成功，期待您的到来！', icon: 'success' })
        this.setData({ name: '', phone: '', attendees: 1, status: 'going', dietary: '' })
      },
      fail: (err) => {
        console.error(err)
        wx.showToast({ title: '提交失败，请重试', icon: 'none' })
      },
      complete: () => {
        this.setData({ submitting: false })
      }
    })
  },

  onShareAppMessage() {
    return {
      title: '请填写婚礼回执',
      path: '/pages/rsvp/rsvp'
    }
  }
})
