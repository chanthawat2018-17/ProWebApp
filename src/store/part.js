import { defineStore } from 'pinia'
import { fetchCatalog } from '@/apis/catalog'

export const usePartStore = defineStore('part', {
  state: () => ({
    categories: [],
    parts: [],
    loaded: false,
    loading: false,
    error: '',

    // ตัวกรองหน้า /part
    searchText: '',
    selectedCategory: null,
    sortBy: 'relevance',
    sortDir: 'asc',
  }),

  getters: {
    categoryName: s => id => s.categories.find(c => c.id === Number(id))?.name ?? '',
    partById: s => id => s.parts.find(p => p.id === Number(id)) ?? null,

    filteredWithSearch(state) {
      const q = (state.searchText || '').trim().toLowerCase()
      let items = state.parts

      if (state.selectedCategory != null)
        items = items.filter(i => i.categoryId === Number(state.selectedCategory))

      if (q)
        items = items.filter(i => i.name.toLowerCase().includes(q) || (i.type || '').toLowerCase().includes(q))

      return items
    },

    visibleParts(state) {
      const items = [...this.filteredWithSearch]
      const dir = state.sortDir === 'desc' ? -1 : 1

      if (state.sortBy === 'price')
        items.sort((a, b) => (a.price - b.price) * dir)
      else if (state.sortBy === 'name')
        items.sort((a, b) => a.name.localeCompare(b.name, 'th') * dir)

      return items
    },

    distinctSocketTypes: s => [...new Set(s.parts.map(p => p.socketType).filter(Boolean))].sort(),
    distinctMemoryTypes: s => [...new Set(s.parts.map(p => p.memoryType).filter(Boolean))].sort(),
  },

  actions: {
    // โหลดครั้งเดียว ใช้ร่วมกันทุกหน้า (part, build, dashboard, product detail)
    async init(force = false) {
      if ((this.loaded && !force) || this.loading)
        return
      this.loading = true
      this.error = ''
      try {
        const { categories, parts } = await fetchCatalog()

        this.categories = categories
        this.parts = parts
        this.loaded = true
      }
      catch (err) {
        console.error('partStore.init error:', err)
        this.error = 'โหลดข้อมูลสินค้าไม่สำเร็จ (ตรวจสอบว่า API server ทำงานอยู่)'
      }
      finally {
        this.loading = false
      }
    },

    clearFilters() {
      this.searchText = ''
      this.selectedCategory = null
      this.sortBy = 'relevance'
      this.sortDir = 'asc'
    },
  },
})
