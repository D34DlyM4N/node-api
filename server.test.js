const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('./server');

test('GET endpoints and error responses', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const path of ['/api/fruits', '/api/cards']) {
      const response = await fetch(base + path);
      assert.equal(response.status, 200);
      const data = await response.json();
      assert.ok(Array.isArray(data) && data.length > 0);
    }
    assert.equal((await fetch(base + '/missing')).status, 404);
    assert.equal((await fetch(base + '/api/fruits', { method: 'POST' })).status, 405);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
