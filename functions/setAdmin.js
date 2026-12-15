// ใช้ตั้ง admin คนแรก:
//   Emulator:  set FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 && node setAdmin.js user@mail.com
//   Production: ต้องมี GOOGLE_APPLICATION_CREDENTIALS (service account) แล้ว node setAdmin.js user@mail.com
// ผู้ใช้ต้องออกจากระบบแล้วเข้าใหม่ จึงจะได้สิทธิ์
const admin = require('firebase-admin')

const email = process.argv[2]
if (!email) {
  console.error('usage: node setAdmin.js <email>')
  process.exit(1)
}

admin.initializeApp({ projectId: 'cp422021-673380549-4' })

admin.auth().getUserByEmail(email)
  .then(u => admin.auth().setCustomUserClaims(u.uid, { ...(u.customClaims || {}), role: 'admin' }).then(() => u))
  .then(u => console.log(`✔ ${u.email} เป็น admin แล้ว (uid: ${u.uid})`))
  .catch(err => {
    console.error(err.message)
    process.exit(1)
  })
