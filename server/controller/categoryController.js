const Category = require('../models/category')

const validId = id => /^\d+$/.test(id)
const pickName = body => (typeof body?.name === 'string' ? body.name.trim() : '')

exports.getAllCategories = (req, res, next) => {
  Category.getAllCategories((err, rows) => {
    if (err)
      return next(err)
    res.json(rows)
  })
}

exports.getCategoryById = (req, res, next) => {
  if (!validId(req.params.id))
    return res.status(400).json({ message: 'Invalid id' })
  Category.getCategoryById(req.params.id, (err, rows) => {
    if (err)
      return next(err)
    if (!rows.length)
      return res.status(404).json({ message: 'Category not found' })
    res.json(rows[0])
  })
}

exports.createCategory = (req, res, next) => {
  const name = pickName(req.body)
  if (!name)
    return res.status(400).json({ message: 'กรุณาระบุชื่อหมวดหมู่' })
  Category.createCategory({ name }, (err, result) => {
    if (err)
      return next(err)
    res.status(201).json({ message: 'Category created successfully', insertedId: result.insertId })
  })
}

exports.updateCategory = (req, res, next) => {
  const name = pickName(req.body)
  if (!validId(req.params.id))
    return res.status(400).json({ message: 'Invalid id' })
  if (!name)
    return res.status(400).json({ message: 'กรุณาระบุชื่อหมวดหมู่' })
  Category.updateCategory(req.params.id, { name }, (err, result) => {
    if (err)
      return next(err)
    if (!result.affectedRows)
      return res.status(404).json({ message: 'Category not found' })
    res.json({ message: 'Category updated successfully' })
  })
}

exports.deleteCategory = (req, res, next) => {
  if (!validId(req.params.id))
    return res.status(400).json({ message: 'Invalid id' })
  Category.deleteCategory(req.params.id, (err, result) => {
    if (err)
      return next(err)
    if (!result.affectedRows)
      return res.status(404).json({ message: 'Category not found' })
    res.json({ message: 'Category deleted successfully' })
  })
}
