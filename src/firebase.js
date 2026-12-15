import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAMtfwDnNHFBjozWPToVad_yxbscpLHVTw',
  authDomain: 'cp422021-673380549-4.firebaseapp.com',
  projectId: 'cp422021-673380549-4',
  storageBucket: 'cp422021-673380549-4.firebasestorage.app',
  messagingSenderId: '232533380202',
  appId: '1:232533380202:web:2c3fb8679e175228f50e13',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

// ใช้ emulator เมื่อรัน dev บนเครื่อง (localhost หรือ 127.0.0.1)
if (['localhost', '127.0.0.1'].includes(location.hostname)) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8085)
}

export { app, auth, db }
