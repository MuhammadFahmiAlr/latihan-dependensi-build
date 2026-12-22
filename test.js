const http = require('http');
const assert = require('assert');
const app = require('./index');

function requestPath(port, path) {
  return new Promise((resolve, reject) => {
    http
      .get(`http://127.0.0.1:${port}${path}`, (res) => {
        res.resume();
        res.on('end', () => resolve(res.statusCode));
      })
      .on('error', reject);
  });
}

async function runTests() {
  const server = app.listen(0);
  try {
    const { port } = server.address();
    const homeStatus = await requestPath(port, '/');
    assert.strictEqual(homeStatus, 200, 'GET / harus mengembalikan 200');

    const healthStatus = await requestPath(port, '/health');
    assert.strictEqual(healthStatus, 200, 'GET /health harus mengembalikan 200');

    console.log('SEMUA TEST LULUS: GET / (200 OK) dan GET /health (200 OK)');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('TEST GAGAL:', err.message);
  process.exit(1);
});
