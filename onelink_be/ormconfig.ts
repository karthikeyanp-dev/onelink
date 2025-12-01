import { DataSource } from 'typeorm';
import { config } from 'dotenv';

// Load environment variables
config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'onelink_user',
  password: process.env.DATABASE_PASSWORD || 'onelink_password',
  database: process.env.DATABASE_NAME || 'onelink_db',
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
  synchronize: false, // Always false for migrations
  logging: process.env.DATABASE_LOGGING === 'true',
  entities: ['src/entities/index.ts'],
  migrations: ['src/migrations/*.ts'],
  migrationsTableName: 'migrations',
});