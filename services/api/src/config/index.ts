import dotenv from "dotenv";

dotenv.config();

const nodeEnv = process.env.NODE_ENV || "development";
const rawCorsOrigin = process.env.CORS_ORIGIN || (nodeEnv === "production" ? "" : "*");
const corsOrigin: string | string[] = rawCorsOrigin === "*"
  ? "*"
  : rawCorsOrigin.split(",").map((origin) => origin.trim()).filter(Boolean);

export interface AppConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string | string[];
  database: {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
  };
}

export const config: AppConfig = {
  port: Number.parseInt(process.env.PORT || "4000", 10),
  nodeEnv,
  corsOrigin,
  database: {
    host: process.env.DB_HOST || "localhost",
    port: Number.parseInt(process.env.DB_PORT || "5432", 10),
    user: process.env.DB_USER || "studentcare",
    password: process.env.DB_PASSWORD || "studentcare_local_dev",
    database: process.env.DB_NAME || "studentcare_dev",
  },
};

export function validateConfig(): void {
  if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
    throw new Error("PORT must be a valid TCP port between 1 and 65535");
  }

  if (config.nodeEnv !== "production") return;

  const missing = [
    ["CORS_ORIGIN", process.env.CORS_ORIGIN],
    ["DB_HOST", process.env.DB_HOST],
    ["DB_USER", process.env.DB_USER],
    ["DB_PASSWORD", process.env.DB_PASSWORD],
    ["DB_NAME", process.env.DB_NAME],
  ].filter(([, value]) => !value).map(([name]) => name);

  if (missing.length > 0) {
    throw new Error(`Missing required production configuration: ${missing.join(", ")}`);
  }
  if (config.corsOrigin === "*" || (Array.isArray(config.corsOrigin) && config.corsOrigin.length === 0)) {
    throw new Error("Production CORS_ORIGIN must be an explicit allowlist of trusted origins");
  }
  if (config.database.password === "studentcare_local_dev") {
    throw new Error("The local development database password cannot be used in production");
  }
}
