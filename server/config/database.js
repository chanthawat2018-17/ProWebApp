require('dotenv').config()
const mysql = require('mysql2')

// ใช้ pool: ต่อใหม่อัตโนมัติเมื่อ connection หลุด (createConnection เดี่ยวจะทำ server ล่ม)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
})

pool.getConnection((err, conn) => {
  if (err)
    return console.error('MySQL connection failed:', err.message)
  console.log('Connected to MySQL database')
  conn.release()
})

module.exports = pool
