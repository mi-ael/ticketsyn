import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Use environment variable directly for compatibility with both SvelteKit and standalone scripts
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
	throw new Error('DATABASE_URL environment variable is not set');
}

const pool = new Pool({
	connectionString: DATABASE_URL
});

export const db = drizzle(pool, { schema });
