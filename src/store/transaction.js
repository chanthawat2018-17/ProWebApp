import { defineStore } from 'pinia'
import { addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, query, serverTimestamp, where } from 'firebase/firestore'
import { db } from '@/firebase'
import { useAuthStore } from '@/store/auth'

const COL = 'transactions'
const toMillis = t => (t?.toMillis ? t.toMillis() : new Date(t || 0).getTime())

export const useTransactionStore = defineStore('transaction', {
  state: () => ({
    transactions: [],
    loading: false,
    error: '',
    unsub: null,
  }),

  getters: {
    count: s => s.transactions.length,
  },

  actions: {
    // ลูกค้าเห็นเฉพาะคำสั่งซื้อของตัวเอง, admin เห็นทั้งหมด
    initRealtime() {
      const authStore = useAuthStore()
      if (this.unsub || !authStore.uid)
        return

      this.loading = true
      this.error = ''

      const base = collection(db, COL)
      const q = authStore.isAdmin ? base : query(base, where('userId', '==', authStore.uid))

      this.unsub = onSnapshot(q, snapshot => {
        this.transactions = snapshot.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt))
        this.loading = false
      }, err => {
        console.error('Firestore listen error:', err)
        this.error = 'โหลดประวัติการสั่งซื้อไม่สำเร็จ'
        this.loading = false
      })
    },

    stopRealtime() {
      this.unsub?.()
      this.unsub = null
      this.transactions = []
    },

    // สร้างคำสั่งซื้อ — throw เมื่อไม่สำเร็จ ให้หน้าที่เรียกจัดการเอง
    async checkout(items, source = 'cart') {
      const authStore = useAuthStore()
      if (!authStore.uid)
        throw new Error('กรุณาเข้าสู่ระบบก่อนสั่งซื้อ')

      const lines = items.map(i => ({
        id: i.id,
        name: i.name,
        price: Number(i.price) || 0,
        qty: Number(i.qty) || 1,
      }))
      if (!lines.length)
        throw new Error('ไม่มีสินค้าในคำสั่งซื้อ')

      const total = lines.reduce((s, i) => s + i.price * i.qty, 0)

      const ref = await addDoc(collection(db, COL), {
        userId: authStore.uid,
        userEmail: authStore.user?.email ?? null,
        items: lines,
        total,
        paymentMethod: 'cash',
        source,
        status: 'completed',
        createdAt: serverTimestamp(),
      })

      return ref.id
    },

    // admin เท่านั้น (บังคับใน firestore.rules ด้วย)
    async clearAll() {
      const snap = await getDocs(collection(db, COL))

      await Promise.all(snap.docs.map(d => deleteDoc(doc(db, COL, d.id))))
    },
  },
})
