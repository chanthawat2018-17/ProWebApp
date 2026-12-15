const db = require('../config/database')

// ชื่อคอลัมน์ primary key ของตาราง categories (ใน pc_build ใช้ id)
const PK = process.env.CATEGORY_PK || 'id'

exports.getAllCategories = callback => db.query('SELECT * FROM categories', callback)
exports.getCategoryById = (id, callback) => db.query('SELECT * FROM categories WHERE ?? = ?', [PK, id], callback)
exports.createCategory = (data, callback) => db.query('INSERT INTO categories SET ?', data, callback)
exports.updateCategory = (id, data, callback) => db.query('UPDATE categories SET ? WHERE ?? = ?', [data, PK, id], callback)
exports.deleteCategory = (id, callback) => db.query('DELETE FROM categories WHERE ?? = ?', [PK, id], callback)
