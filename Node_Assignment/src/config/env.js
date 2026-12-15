import 'dotenv/config'

const jwtSecret = process.env.JWT_SECRET?.trim()
if (!jwtSecret || jwtSecret === 'change-me-to-a-long-random-secret') {
  throw new Error('Set JWT_SECRET to a unique random secret before starting the server')
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crm_leads',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
}
