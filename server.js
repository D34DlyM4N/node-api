const http = require('node:http');

const fruits = [
  { id: 1, name: 'Apple', color: 'Red' },
  { id: 2, name: 'Banana', color: 'Yellow' },
  { id: 3, name: 'Orange', color: 'Orange' },
  { id: 4, name: 'Grape', color: 'Purple' }
];

const cardModels = [
  { id: 1, name: 'Classic', type: 'Standard' },
  { id: 2, name: 'Premium', type: 'Gold' },
  { id: 3, name: 'Business', type: 'Corporate' },
  { id: 4, name: 'Enterprise ', type: 'SCN' },
  { id: 4, name: 'INT ', type: 'ANK' }
];

function createServer() {
  return http.createServer((req, res) => {
    const send = (status, body, headers = {}) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
      res.end(JSON.stringify(body));
    };

    let pathname;
    try {
      pathname = new URL(req.url, 'http://localhost').pathname;
    } catch {
      return send(400, { error: 'Invalid URL' });
    }

    const routes = { '/api/fruits': fruits, '/api/cards': cardModels };
    if (!Object.hasOwn(routes, pathname)) return send(404, { error: 'Not found' });
    if (req.method !== 'GET') return send(405, { error: 'Method not allowed' }, { Allow: 'GET' });
    return send(200, routes[pathname]);
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

module.exports = { createServer };
