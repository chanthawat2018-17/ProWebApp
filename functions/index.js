// Cloud Functions — ตั้งสิทธิ์ admin ให้ผู้ใช้ (เรียกได้เฉพาะ admin)
// สร้าง admin คนแรกด้วยสคริปต์ functions/setAdmin.js
const { functions, auth, cloudRegion } = require('./bootstrap')
const { checkNotAdmin, createSuccess, createReject } = require('./utils')

exports.setRole = functions
  .region(cloudRegion)
  .https.onCall(async (data, context) => {
    const denied = checkNotAdmin(context)
    if (denied)
      return denied

    const email = String(data?.email || '').trim()
    const role = data?.role === 'admin' ? 'admin' : 'user'
    if (!email)
      return createReject('ต้องระบุ email')

    try {
      const user = await auth.getUserByEmail(email)

      await auth.setCustomUserClaims(user.uid, { ...(user.customClaims || {}), role })

      return createSuccess({ uid: user.uid, role })
    }
    catch (err) {
      return createReject(err.message)
    }
  })
