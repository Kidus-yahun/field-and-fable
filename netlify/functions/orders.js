const crypto = require('node:crypto');
const { products } = require('../../store-data');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: { Allow: 'POST' }, body: '' };
  try {
    const data = JSON.parse(event.body || '{}');
    if (!Array.isArray(data.items) || !data.items.length) return reply(400, { error: 'Your basket is empty.' });
    const lines = data.items.map(line => {
      const product = products.find(item => item.id === line.id);
      const quantity = Math.max(1, Math.min(20, Number(line.quantity) || 1));
      return product ? { id: product.id, name: product.name, quantity, price: product.price } : null;
    }).filter(Boolean);
    if (!lines.length) return reply(400, { error: 'No valid products were found in your basket.' });
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const order = { id: crypto.randomUUID().slice(0, 8).toUpperCase(), items: lines, total, createdAt: new Date().toISOString() };
    return reply(201, { message: 'Demo order received. No payment was taken.', order });
  } catch { return reply(400, { error: 'Please send a valid order.' }); }
};

function reply(statusCode, value) {
  return { statusCode, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify(value) };
}
