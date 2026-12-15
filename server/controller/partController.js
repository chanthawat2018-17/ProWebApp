const Part = require('../models/part')

// ฟิลด์ที่ client แก้ไขได้ (กัน mass-assignment เช่น ส่ง partID มาเขียนทับ)
const FIELDS = ['name', 'price', 'sockettype', 'memorytype', 'category_id', 'image']

const pickPart = (body, partial) => {
  const data = {}
  for (const f of FIELDS) {
    if (body[f] !== undefined)
      data[f] = body[f] === '' ? null : body[f]
  }

  if (!partial || 'name' in data) {
    if (typeof data.name !== 'string' || !data.name.trim())
      return { error: 'กรุณาระบุชื่อสินค้า' }
    data.name = data.name.trim()
  }
  if (!partial || 'price' in data) {
    const price = Number(data.price)
    if (!Number.isFinite(price) || price < 0)
      return { error: 'ราคาต้องเป็นตัวเลขตั้งแต่ 0 ขึ้นไป' }
    data.price = price
  }
  if (!partial || 'category_id' in data) {
    if (!Number.isInteger(Number(data.category_id)))
      return { error: 'กรุณาเลือกหมวดหมู่' }
    data.category_id = Number(data.category_id)
  }

  return { data }
}

const validId = id => /^\d+$/.test(id)

exports.getAllParts = (req, res, next) => {
  Part.getAllParts((err, parts) => {
    if (err)
      return next(err)
    res.json(parts)
  })
}

exports.getPartById = (req, res, next) => {
  if (!validId(req.params.partID))
    return res.status(400).json({ message: 'Invalid id' })
  Part.getPartById(req.params.partID, (err, rows) => {
    if (err)
      return next(err)
    if (!rows.length)
      return res.status(404).json({ message: 'Part not found' })
    res.json(rows[0])
  })
}

exports.createPart = (req, res, next) => {
  const { data, error } = pickPart(req.body || {}, false)
  if (error)
    return res.status(400).json({ message: error })
  Part.createPart(data, (err, result) => {
    if (err)
      return next(err)
    res.status(201).json({ message: 'Part created successfully', insertedId: result.insertId })
  })
}

exports.updatePart = (req, res, next) => {
  if (!validId(req.params.partID))
    return res.status(400).json({ message: 'Invalid id' })
  const { data, error } = pickPart(req.body || {}, true)
  if (error)
    return res.status(400).json({ message: error })
  if (!Object.keys(data).length)
    return res.status(400).json({ message: 'ไม่มีข้อมูลให้แก้ไข' })
  Part.updatePart(req.params.partID, data, (err, result) => {
    if (err)
      return next(err)
    if (!result.affectedRows)
      return res.status(404).json({ message: 'Part not found' })
    res.json({ message: 'Part updated successfully' })
  })
}

exports.deletePart = (req, res, next) => {
  if (!validId(req.params.partID))
    return res.status(400).json({ message: 'Invalid id' })
  Part.deletePart(req.params.partID, (err, result) => {
    if (err)
      return next(err)
    if (!result.affectedRows)
      return res.status(404).json({ message: 'Part not found' })
    res.json({ message: 'Part deleted successfully' })
  })
}
