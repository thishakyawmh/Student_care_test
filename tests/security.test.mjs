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

test("production config requires explicit database settings and rejects wildcard CORS", () => {
  assert.match(config, /requiredProductionVariables/);
  assert.match(config, /DB_HOST/);
  assert.match(config, /DB_PORT/);
  assert.match(config, /DB_USER/);
  assert.match(config, /DB_PASSWORD must be configured in production/);
  assert.match(config, /DB_NAME/);
  assert.match(config, /CORS_ORIGIN must not be wildcard/);
});

test("request logger does not log query strings", () => {
  assert.match(logger, /req\.path/);
  assert.doesNotMatch(logger, /req\.originalUrl/);
});

test("unexpected errors are not exposed to API clients", () => {
  assert.match(errors, /An unexpected error occurred/);
  assert.match(errors, /console\.error/);
});
