import http from 'http';
import { createApp } from '../services/api/dist/app.js';

const app = createApp();
const server = app.listen(4000, async () => {
  console.log('[Test API] Server listening on port 4000');

  const check = (url) => {
    return new Promise((resolve, reject) => {
      http.get(url, (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          resolve({ status: res.statusCode, body: JSON.parse(body) });
        });
      }).on('error', reject);
    });
  };

  try {
    const health = await check('http://127.0.0.1:4000/health');
    console.log('[Test API] GET /health returned status:', health.status);
    console.log('[Test API] Response Body:\n', JSON.stringify(health.body, null, 2));

    const users = await check('http://127.0.0.1:4000/api/v1/users');
    console.log('\n[Test API] GET /api/v1/users returned status:', users.status);
    console.log('[Test API] Users Count:', users.body.data.length);
  } catch (err) {
    console.error('[Test API] Request failed:', err);
  } finally {
    server.close(() => {
      console.log('\n[Test API] Server successfully stopped.');
      process.exit(0);
    });
  }
});

