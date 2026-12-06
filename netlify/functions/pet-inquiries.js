const crypto = require('node:crypto');
const { pets } = require('../../store-data');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: { Allow: 'POST' }, body: '' };
  try {
    const data = JSON.parse(event.body || '{}');
    const pet = pets.find(item => item.id === data.petId);
    if (!pet || !data.name || !data.email) return reply(400, { error: 'Please add your name and email.' });
    const inquiry = { id: crypto.randomUUID().slice(0, 8).toUpperCase(), pet: pet.name, name: String(data.name).slice(0, 100), email: String(data.email).slice(0, 200), createdAt: new Date().toISOString() };
    return reply(201, { message: `Thanks! Your meet-and-greet request for ${pet.name} was received in this demo. It is not stored or sent.` });
  } catch { return reply(400, { error: 'Please send valid inquiry details.' }); }
};

function reply(statusCode, value) {
  return { statusCode, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify(value) };
}
