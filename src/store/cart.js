import { defineStore } from 'pinia'

const PERSIST_KEY = 'cart-items-v1'

const load = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(PERSIST_KEY))

    return Array.isArray(parsed) ? parsed.filter(i => i && i.id != null && i.qty > 0) : []
  }
  catch {
    return []
  }
}

// เก็บเฉพาะข้อมูลที่ต้องใช้ ไม่เก็บ object ดิบทั้งก้อน
const toLine = (p, qty) => ({
  id: p.id,
  name: p.name,
  price: Number(p.price) || 0,
  image: p.image ?? null,
  categoryId: p.categoryId ?? null,
  qty,
})

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: load(),
  }),

  getters: {
    itemCount: s => s.items.reduce((n, i) => n + i.qty, 0),
    subtotal: s => s.items.reduce((sum, i) => sum + i.price * i.qty, 0),
    totalPrice() {
      return this.subtotal
    },
  },

  actions: {
    _save() {
      try {
        localStorage.setItem(PERSIST_KEY, JSON.stringify(this.items))
      }
      catch { /* storage ไม่พร้อมใช้งาน */ }
    },

    _find(id) {
      return this.items.find(i => i.id === id)
    },

    addToCart(product, qty = 1) {
      if (!product || product.id == null)
        return
      const line = this._find(product.id)

      if (line)
        line.qty += qty
      else
        this.items.push(toLine(product, Math.max(1, qty)))
      this._save()
    },

    setQty(id, qty) {
      const q = Math.floor(Number(qty))
      if (!Number.isFinite(q) || q <= 0)
        return this.removeFromCart(id)
      const line = this._find(id)
      if (line) {
        line.qty = q
        this._save()
      }
    },

    increaseQty(id) {
      const line = this._find(id)
      if (line)
        this.setQty(id, line.qty + 1)
    },

    decreaseQty(id) {
      const line = this._find(id)
      if (line)
        this.setQty(id, line.qty - 1)
    },

    removeFromCart(id) {
      this.items = this.items.filter(i => i.id !== id)
      this._save()
    },

    clearCart() {
      this.items = []
      this._save()
    },
  },
})
