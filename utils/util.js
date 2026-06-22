// utils/util.js

/** 计算距离指定日期的剩余天数 */
function daysUntil(targetDate) {
  const now = new Date()
  const target = new Date(targetDate)
  now.setHours(0, 0, 0, 0)
  target.setHours(0, 0, 0, 0)
  const diff = target.getTime() - now.getTime()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

/** 格式化日期为中文 */
function formatDateCN(dateStr) {
  const d = new Date(dateStr)
  const weekMap = ['日', '一', '二', '三', '四', '五', '六']
  return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 ' +
    '星期' + weekMap[d.getDay()]
}

/** 电话呼叫 */
function makeCall(phone) {
  wx.makePhoneCall({ phoneNumber: phone })
}

/** 打开地图导航 */
function openMap(latitude, longitude, name, address) {
  wx.openLocation({
    latitude, longitude,
    name: name || '',
    address: address || '',
    scale: 16
  })
}

module.exports = {
  daysUntil,
  formatDateCN,
  makeCall,
  openMap
}
