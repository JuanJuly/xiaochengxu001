// cloudfunctions/submitRSVP/index.js
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database()

exports.main = async (event, context) => {
  const { name, phone, attendees, status, dietary } = event

  // 校验
  if (!name || !phone) {
    return { success: false, msg: '姓名和手机号为必填项' }
  }
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return { success: false, msg: '手机号格式不正确' }
  }

  try {
    const result = await db.collection('rsvp').add({
      data: {
        name,
        phone,
        attendees: attendees || 1,
        status: status || 'going',
        dietary: dietary || '',
        createTime: db.serverDate()
      }
    })
    return { success: true, id: result._id }
  } catch (err) {
    console.error('提交回执失败:', err)
    return { success: false, msg: '服务器错误，请稍后重试' }
  }
}
