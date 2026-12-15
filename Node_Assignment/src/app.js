import express from 'express'
import authRoutes from './routes/auth.routes.js'
import enquiryRoutes from './routes/enquiry.routes.js'

const app = express()

app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/enquiries', enquiryRoutes)

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((err, _req, res, _next) => {
  if (res.headersSent) return _next(err)
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON payload' })
  }
  if (err?.code === 11000) {
    return res.status(409).json({ message: 'Duplicate value violates unique constraint' })
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: 'Invalid request' })
  }
  console.error(err)
  res.status(500).json({ message: 'Internal server error' })
})

export default app
