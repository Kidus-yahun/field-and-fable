const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { products, pets } = require('./store-data');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');
const orders = [];
const inquiries = [];
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};
function send(res, status, value, type = 'application/json; charset=utf-8') { res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(Buffer.isBuffer(value) || typeof value === 'string' ? value : JSON.stringify(value)); }
function body(req) { return new Promise((resolve, reject) => { let raw = ''; req.on('data', chunk => { raw += chunk; if (raw.length > 1e6) reject(new Error('Request too large')); }); req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { reject(new Error('Invalid JSON')); } }); req.on('error', reject); }); }
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (req.method === 'GET' && url.pathname === '/api/products') return send(res, 200, products);
    if (req.method === 'GET' && url.pathname === '/api/pets') return send(res, 200, pets);
    if (req.method === 'POST' && url.pathname === '/api/orders') {
      const data = await body(req);
      if (!Array.isArray(data.items) || !data.items.length) return send(res, 400, { error: 'Your basket is empty.' });
      const lines = data.items.map(line => { const product = products.find(item => item.id === line.id); const quantity = Math.max(1, Math.min(20, Number(line.quantity) || 1)); return product ? { id: product.id, name: product.name, quantity, price: product.price } : null; }).filter(Boolean);
      if (!lines.length) return send(res, 400, { error: 'No valid products were found in your basket.' });
      const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
      const order = { id: crypto.randomUUID().slice(0, 8).toUpperCase(), items: lines, total, createdAt: new Date().toISOString() }; orders.push(order);
      return send(res, 201, { message: 'Demo order received. No payment was taken.', order });
    }
    if (req.method === 'POST' && url.pathname === '/api/pet-inquiries') {
      const data = await body(req); const pet = pets.find(item => item.id === data.petId);
      if (!pet || !data.name || !data.email) return send(res, 400, { error: 'Please add your name and email.' });
      const inquiry = { id: crypto.randomUUID().slice(0, 8).toUpperCase(), pet: pet.name, name: String(data.name).slice(0, 100), email: String(data.email).slice(0, 200), createdAt: new Date().toISOString() }; inquiries.push(inquiry);
      return send(res, 201, { message: `Thanks! Your meet-and-greet request for ${pet.name} is saved in this demo.` });
    }
    if (url.pathname.startsWith('/api/')) return send(res, 404, { error: 'Not found.' });
    const relative = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const file = path.resolve(ROOT, relative);
    if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT, 'index.html')) return send(res, 403, 'Forbidden', 'text/plain');
    fs.readFile(file, (err, content) => err ? send(res, 404, 'Not found', 'text/plain') : send(res, 200, content, mime[path.extname(file)] || 'application/octet-stream'));
  } catch (error) { send(res, 400, { error: error.message || 'Something went wrong.' }); }
});
server.listen(PORT, () => console.log(`Field & Fable is ready at http://localhost:${PORT}`));
