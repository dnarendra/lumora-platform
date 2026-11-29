import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';

Object.assign(process.env, {
  NODE_ENV: 'test',
  PORT: '4000',
  MONGODB_URI: 'mongodb://127.0.0.1:27017/lumora-test',
  WEB_ORIGIN: 'http://localhost:4000',
  ACCESS_TOKEN_SECRET: 'test-access-token-secret-long-enough-for-tests',
  REFRESH_TOKEN_SECRET: 'test-refresh-token-secret-long-enough-for-tests',
  CSRF_SECRET: 'test-csrf-secret-long-enough-for-tests'
});

const { app } = await import('../src/app.js');

test('serves CSRF requests under every configured API prefix for the web origin', async t => {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  });

  const { port } = server.address();
  for (const prefix of ['/api/v1', '/v1']) {
    const response = await fetch(`http://127.0.0.1:${port}${prefix}/auth/csrf`, {
      headers: { Origin: 'http://localhost:4000' }
    });

    assert.equal(response.status, 200, `${prefix} should serve the CSRF endpoint`);
    assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:4000');
    assert.ok(response.headers.has('ratelimit-policy'), `${prefix} should apply the API rate limit`);
    assert.equal(typeof (await response.json()).csrfToken, 'string');
  }
});
