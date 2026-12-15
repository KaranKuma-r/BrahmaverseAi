import app from './app.js'
import { connectDB } from './config/db.js'
import { config } from './config/env.js'

async function start() {
  try {
    await connectDB()
    app.listen(config.port, () => {
      console.log(`CRM API listening on port ${config.port}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err.message)
    process.exit(1)
  }
}

start()
