// eslint-disable-next-line no-unused-vars
module.exports = function errorHandler(err, req, res, next) {
  console.error(err)

  // FK: ลบหมวดที่ยังมีสินค้าอยู่ / ใส่ category_id ที่ไม่มีจริง
  if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.code === 'ER_NO_REFERENCED_ROW_2')
    return res.status(409).json({ message: 'ข้อมูลอ้างอิงไม่ถูกต้อง หรือยังถูกใช้งานอยู่' })
  if (err.code === 'ER_BAD_FIELD_ERROR')
    return res.status(400).json({ message: 'มีฟิลด์ที่ไม่มีในตาราง' })

  res.status(500).json({ message: 'Internal server error' })
}
