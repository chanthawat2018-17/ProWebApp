const db = require('../config/database')

exports.getAllParts = callback => db.query('SELECT * FROM part ORDER BY partID', callback)
exports.getPartById = (id, callback) => db.query('SELECT * FROM part WHERE partID = ?', [id], callback)
exports.createPart = (data, callback) => db.query('INSERT INTO part SET ?', data, callback)
exports.updatePart = (id, data, callback) => db.query('UPDATE part SET ? WHERE partID = ?', [data, id], callback)
exports.deletePart = (id, callback) => db.query('DELETE FROM part WHERE partID = ?', [id], callback)
