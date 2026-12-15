// เรียก REST API (server/) สำหรับหมวดหมู่และสินค้า + normalize ชื่อคอลัมน์จาก MySQL ให้เป็นรูปแบบเดียว
import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
})

// หมวดที่ใช้เช็กความเข้ากันได้ (ตรงกับ categoryID ในฐานข้อมูล)
export const CATEGORY = { CPU: 1, MAINBOARD: 2, RAM: 4 }

export const normalizeCategory = c => ({
  id: Number(c.categoryID ?? c.categoryId ?? c.id),
  name: c.name ?? 'ไม่ระบุหมวด',
})

export const normalizePart = p => ({
  id: Number(p.partID ?? p.partId ?? p.id),
  categoryId: Number(p.category_id ?? p.categoryId ?? p.cat_id),
  name: p.name ?? 'Unknown',
  type: p.type ?? null,
  price: Number(p.price) || 0,
  image: p.image || null,
  socketType: p.sockettype ?? p.socket ?? null,
  memoryType: p.memorytype ?? p.memory_type ?? null,
})

export const fetchCatalog = async () => {
  const [catRes, partRes] = await Promise.all([api.get('/categories'), api.get('/parts')])

  return {
    categories: (Array.isArray(catRes.data) ? catRes.data : []).map(normalizeCategory),
    parts: (Array.isArray(partRes.data) ? partRes.data : []).map(normalizePart),
  }
}

export const NO_IMAGE = 'https://placehold.co/400x300/EEEEEE/888888?text=No+Image'

export const currency = n => `฿${Number(n ?? 0).toLocaleString()}`
