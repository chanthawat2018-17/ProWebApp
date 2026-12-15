require('dotenv').config()
const express = require('express')
const cors = require('cors')
const categoryRouter = require('./routers/categoryRouter')
const partRouter = require('./routers/partRouter')
const errorMiddleware = require('./middleware/errorMiddleware')

const app = express()
const PORT = process.env.PORT || 3000

// อนุญาตเฉพาะ origin ของหน้าเว็บ (ตั้งใน .env: CORS_ORIGIN=http://localhost:5173,https://xxx.web.app)
const origins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5050')
  .split(',').map(s => s.trim()).filter(Boolean)

app.use(cors({ origin: origins }))
app.use(express.json({ limit: '100kb' }))

app.use('/categories', categoryRouter)
app.use('/parts', partRouter)

app.use((req, res) => res.status(404).json({ message: 'Not found' }))
app.use(errorMiddleware)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
