import { defineStore } from 'pinia'
import { CATEGORY } from '@/apis/catalog'
import { usePartStore } from '@/store/part'

const PERSIST_KEY = 'build-selectedParts'

const load = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(PERSIST_KEY))

    return Array.isArray(parsed) ? parsed : []
  }
  catch {
    return []
  }
}

export const useBuildStore = defineStore('build', {
  state: () => ({
    selectedParts: load(), // 1 ชิ้นต่อ 1 หมวด
  }),

  getters: {
    totalPrice: s => s.selectedParts.reduce((sum, p) => sum + (p.price || 0), 0),
    selectedPartsCount: s => s.selectedParts.length,
    selectedByCategory: s => catId => s.selectedParts.find(p => p.categoryId === Number(catId)) ?? null,
    isSelected: s => part => s.selectedParts.some(p => p.id === part?.id),

    // สินค้าในหมวด + กรองตามความเข้ากันได้กับชิ้นที่เลือกไว้แล้ว
    compatibleParts() {
      return categoryId => {
        const catId = Number(categoryId)
        const cpu = this.selectedByCategory(CATEGORY.CPU)
        const mb = this.selectedByCategory(CATEGORY.MAINBOARD)
        const ram = this.selectedByCategory(CATEGORY.RAM)

        let list = usePartStore().parts.filter(p => p.categoryId === catId)

        if (catId === CATEGORY.MAINBOARD) {
          if (cpu?.socketType)
            list = list.filter(p => p.socketType === cpu.socketType)
          if (ram?.memoryType)
            list = list.filter(p => p.memoryType === ram.memoryType)
        }
        if (catId === CATEGORY.CPU && mb?.socketType)
          list = list.filter(p => p.socketType === mb.socketType)
        if (catId === CATEGORY.RAM && mb?.memoryType)
          list = list.filter(p => p.memoryType === mb.memoryType)

        return list
      }
    },
  },

  actions: {
    _save() {
      try {
        localStorage.setItem(PERSIST_KEY, JSON.stringify(this.selectedParts))
      }
      catch { /* storage ไม่พร้อมใช้งาน */ }
    },

    togglePart(part) {
      if (!part)
        return
      const wasSelected = this.isSelected(part)

      this.selectedParts = this.selectedParts.filter(p => p.categoryId !== part.categoryId)
      if (!wasSelected)
        this.selectedParts.push(part)

      // เปลี่ยน CPU/Mainboard/RAM แล้วชิ้นอื่นอาจไม่เข้ากัน → เอาออก
      this._dropIncompatible()
      this._save()
    },

    removePart(categoryId) {
      this.selectedParts = this.selectedParts.filter(p => p.categoryId !== Number(categoryId))
      this._save()
    },

    clearBuild() {
      this.selectedParts = []
      this._save()
    },

    _dropIncompatible() {
      const cpu = this.selectedByCategory(CATEGORY.CPU)
      const mb = this.selectedByCategory(CATEGORY.MAINBOARD)
      const ram = this.selectedByCategory(CATEGORY.RAM)

      const bad = new Set()
      if (cpu && mb && cpu.socketType && mb.socketType && cpu.socketType !== mb.socketType)
        bad.add(CATEGORY.MAINBOARD)
      if (ram && mb && ram.memoryType && mb.memoryType && ram.memoryType !== mb.memoryType)
        bad.add(CATEGORY.RAM)

      if (bad.size)
        this.selectedParts = this.selectedParts.filter(p => !bad.has(p.categoryId))
    },
  },
})
