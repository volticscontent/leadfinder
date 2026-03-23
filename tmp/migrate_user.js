require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function migrate() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS "User" (
                id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                role TEXT DEFAULT 'viewer',
                active BOOLEAN DEFAULT true,
                "createdAt" TIMESTAMPTZ DEFAULT now(),
                "updatedAt" TIMESTAMPTZ DEFAULT now()
            )
        `);
        console.log('✅ User table created successfully!');
    } catch (err) {
        console.error('❌ Error:', err.message);
    } finally {
        await pool.end();
        process.exit(0);
    }
}

migrate();
