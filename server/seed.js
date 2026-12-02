import 'dotenv/config'
import { connectDatabase, disconnectDatabase } from './config/db.js'
import { seedDatabase } from './utils/seedDatabase.js'

async function run() {
  try {
    await connectDatabase()
    await seedDatabase()
    await disconnectDatabase()
    console.log('[seed] Proceso finalizado.')
    process.exit(0)
  } catch (error) {
    console.error('[seed] Error:', error)
    process.exit(1)
  }
}

run()
