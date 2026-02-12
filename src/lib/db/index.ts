import { drizzle } from 'drizzle-orm/neon-serverless';
import { Pool } from '@neondatabase/serverless';
import * as schema from './schema';

// Singleton pool instance
let pool: Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;

/**
 * Get database connection pool
 * Creates a new pool if one doesn't exist, otherwise returns existing pool
 */
export function getPool(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error(
        'DATABASE_URL environment variable is not set. Please configure your Neon database connection string.'
      );
    }

    try {
      pool = new Pool({
        connectionString,
        max: parseInt(process.env.DATABASE_POOL_MAX || '10', 10),
        idleTimeoutMillis: parseInt(process.env.DATABASE_IDLE_TIMEOUT || '30000', 10),
        connectionTimeoutMillis: parseInt(process.env.DATABASE_CONNECT_TIMEOUT || '10000', 10),
      });

      // Log pool events in development
      if (process.env.NODE_ENV === 'development') {
        pool.on('error', (err: Error) => {
          console.error('Unexpected error on idle database client', err);
        });

        pool.on('connect', () => {
          console.log('Database pool connection established');
        });

        pool.on('remove', () => {
          console.log('Database client removed from pool');
        });
      }

      // Graceful shutdown handler
      const shutdown = async () => {
        if (pool) {
          console.log('Closing database pool...');
          await pool.end();
          pool = null;
          db = null;
          console.log('Database pool closed');
        }
      };

      // Register shutdown handlers
      process.on('SIGINT', shutdown);
      process.on('SIGTERM', shutdown);
      process.on('beforeExit', shutdown);
    } catch (error) {
      console.error('Failed to create database pool:', error);
      throw new Error('Database pool initialization failed');
    }
  }

  return pool;
}

/**
 * Get Drizzle database instance
 * Creates a new instance if one doesn't exist, otherwise returns existing instance
 */
export function getDb() {
  if (!db) {
    const pool = getPool();
    db = drizzle(pool, {
      schema,
      logger: process.env.NODE_ENV === 'development',
    });
  }

  return db;
}

/**
 * Execute a database query with automatic connection management
 * Handles errors and ensures proper connection cleanup
 */
export async function executeQuery<T>(
  queryFn: (db: ReturnType<typeof getDb>) => Promise<T>
): Promise<T> {
  try {
    const database = getDb();
    return await queryFn(database);
  } catch (error) {
    console.error('Database query error:', error);
    throw new DatabaseError('Failed to execute database query', { cause: error });
  }
}

/**
 * Execute a database transaction
 * Automatically handles rollback on error
 */
export async function executeTransaction<T>(
  transactionFn: (tx: Parameters<Parameters<ReturnType<typeof getDb>['transaction']>[0]>[0]) => Promise<T>
): Promise<T> {
  try {
    const database = getDb();
    return await database.transaction(transactionFn);
  } catch (error) {
    console.error('Database transaction error:', error);
    throw new DatabaseError('Failed to execute database transaction', { cause: error });
  }
}

/**
 * Custom database error class
 */
export class DatabaseError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'DatabaseError';
  }
}

/**
 * Health check for database connection
 */
export async function checkDatabaseHealth(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}> {
  const start = Date.now();

  try {
    const database = getDb();
    await (database.execute as any)('SELECT 1');
    const latency = Date.now() - start;

    return {
      healthy: true,
      latency,
    };
  } catch (error) {
    return {
      healthy: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Close database connections
 * Should be called during application shutdown
 */
export async function closeDatabase(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    db = null;
  }
}

// Export schema and types
export * from './schema';

// Default export
export default getDb;
