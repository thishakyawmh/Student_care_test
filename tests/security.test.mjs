import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const app = read("../services/api/src/app.ts");
const config = read("../services/api/src/config/index.ts");
const logger = read("../services/api/src/middlewares/requestLogger.ts");
const errors = read("../services/api/src/middlewares/errorHandler.ts");

test("mock API routes are disabled in production", () => {
  assert.match(app, /config\.nodeEnv === 'production'/);
  assert.match(app, /MOCK_API_DISABLED/);
});

test("production config rejects wildcard CORS and missing database password", () => {
  assert.match(config, /CORS_ORIGIN must be set to an explicit trusted origin/);
  assert.match(config, /DB_PASSWORD must be configured in production/);
});

test("request logger does not log query strings", () => {
  assert.match(logger, /req\.path/);
  assert.doesNotMatch(logger, /req\.originalUrl/);
});

test("unexpected errors are not exposed to API clients", () => {
  assert.match(errors, /An unexpected error occurred/);
  assert.match(errors, /console\.error/);
});
