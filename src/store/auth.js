import { defineStore } from 'pinia'
import { auth } from '@/firebase'
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'

// แปลง error code ของ Firebase เป็นข้อความภาษาไทย
const ERROR_TEXT = {
  'auth/invalid-email': 'รูปแบบอีเมลไม่ถูกต้อง',
  'auth/invalid-credential': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
  'auth/wrong-password': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
  'auth/user-not-found': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
  'auth/email-already-in-use': 'อีเมลนี้ถูกใช้สมัครแล้ว',
  'auth/weak-password': 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร',
  'auth/too-many-requests': 'พยายามเข้าสู่ระบบบ่อยเกินไป กรุณารอสักครู่',
  'auth/popup-closed-by-user': 'ปิดหน้าต่างเข้าสู่ระบบก่อนทำรายการเสร็จ',
}
const toMessage = err => ERROR_TEXT[err?.code] || err?.message || 'เกิดข้อผิดพลาด'

let readyResolve
const readyPromise = new Promise(resolve => { readyResolve = resolve })

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    displayName: '',
    role: null,
    loading: false,
    ready: false,
  }),

  getters: {
    isLoggedIn: s => !!s.user,
    isAdmin: s => s.role === 'admin',
    uid: s => s.user?.uid ?? null,
  },

  actions: {
    initAuthListener() {
      onAuthStateChanged(auth, async user => {
        await this._setUser(user)
        this.ready = true
        readyResolve()
      })
    },

    async _setUser(user) {
      if (user) {
        const token = await user.getIdTokenResult()

        this.user = user
        this.displayName = user.displayName || user.email
        this.role = token.claims.role ?? 'user'
      }
      else {
        this.user = null
        this.displayName = ''
        this.role = null
      }
    },

    // ใช้ใน router guard: รอจนรู้สถานะล็อกอินก่อน
    waitUntilReady() {
      return readyPromise
    },

    async _run(fn) {
      this.loading = true
      try {
        await fn()
        // อัปเดต state ทันที ไม่ต้องรอ onAuthStateChanged (กัน router guard เด้งกลับหน้า login)
        await this._setUser(auth.currentUser)

        return { success: true }
      }
      catch (err) {
        return { success: false, message: toMessage(err) }
      }
      finally {
        this.loading = false
      }
    },

    signin(email, password, remember = true) {
      return this._run(async () => {
        await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence)
        await signInWithEmailAndPassword(auth, email.trim(), password)
      })
    },

    signinGoogle() {
      return this._run(() => signInWithPopup(auth, new GoogleAuthProvider()))
    },

    signup(name, email, password) {
      return this._run(async () => {
        const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password)
        if (name?.trim()) {
          await updateProfile(user, { displayName: name.trim() })
        }
      })
    },

    resetPassword(email) {
      return this._run(() => sendPasswordResetEmail(auth, email.trim()))
    },

    updateName(name) {
      return this._run(async () => {
        await updateProfile(auth.currentUser, { displayName: name.trim() })
      })
    },

    async signout() {
      await signOut(auth)
      await this._setUser(null)
    },
  },
})
