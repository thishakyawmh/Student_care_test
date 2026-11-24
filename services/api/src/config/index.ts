import dotenv from 'dotenv';

// Load .env if present for local development.
dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

const requiredProductionVariables = [
  'CORS_ORIGIN',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
];

if (isProduction) {
  const missing = requiredProductionVariables.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) {
    throw new Error(`Missing required production environment variables: ${missing.join(', ')}`);
  }

  if (process.env.CORS_ORIGIN?.trim() === '*') {
    throw new Error('CORS_ORIGIN must not be wildcard (*) in production');
  }
}

export interface AppConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  database: {
    host: string;
    port: number;
    user: string;
    password?: string;
    database: string;
  };
}

export const config: AppConfig = {
  port: Number.parseInt(process.env.PORT || '4000', 10),
  nodeEnv,
  corsOrigin: process.env.CORS_ORIGIN || (isProduction ? '' : '*'),
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: Number.parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER || 'studentcare',
    password: process.env.DB_PASSWORD || (isProduction ? undefined : 'studentcare_local_dev'),
    database: process.env.DB_NAME || 'studentcare_dev',
  },
};
