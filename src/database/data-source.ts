import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

// Цей файл використовується TypeORM CLI для міграцій:
// npm run migration:run  — запустити всі міграції
// npm run migration:revert — відкатити останню міграцію
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'risele',
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
});
