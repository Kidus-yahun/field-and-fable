const products = [
  { id: 'fresh-milk', name: 'Fresh farm milk', category: 'Dairy', price: 85, unit: '1 litre · guide', tag: 'Dairy', description: 'Cool morning milk from local cows. Confirm today’s litre price with the seller.' },
  { id: 'farm-cheese', name: 'Farm cheese', category: 'Dairy', price: 420, unit: '250 g · guide', tag: 'Dairy', description: 'A small wheel of farmhouse cheese. Flavour and salt vary by maker.' },
  { id: 'lamb-box', name: 'Sheep meat cuts', category: 'Meat', price: 1250, unit: '1 kg · guide', tag: 'Meat', description: 'Guide price for 1 kg. Confirm today’s quote with a local seller.' },
  { id: 'beef-box', name: 'Beef cuts', category: 'Meat', price: 2013, unit: '1 kg · guide', tag: 'Meat', description: 'Illustrative Addis price. Confirm cut and current quote.' },
  { id: 'whole-chicken', name: 'Whole chicken', category: 'Meat', price: 1035, unit: '1 kg · guide', tag: 'Meat', description: 'Guide price per kg. Confirm weight and seller quote.' },
  { id: 'wool-throw', name: 'Wool shoulder wrap', category: 'Fibre', price: 2400, unit: 'one size · sample', tag: 'Fibre', description: 'Hand-felted wool wrap. Confirm fibre and size with the maker.' },
  { id: 'cotton-cloth', name: 'Handwoven cotton', category: 'Fibre', price: 1800, unit: 'one length · sample', tag: 'Fibre', description: 'A length of woven cotton for home or dressmaking.' },
  { id: 'farm-compost', name: 'Farm compost', category: 'Manure', price: 350, unit: '20 kg · sample', tag: 'Manure', description: 'Rested livestock compost for gardens and small plots.' },
  { id: 'bagged-manure', name: 'Bagged manure', category: 'Manure', price: 220, unit: '10 kg · sample', tag: 'Manure', description: 'Dried manure for soil. Handle with care and keep dry.' },
  { id: 'work-harness', name: 'Work harness', category: 'Working animals', price: 1600, unit: 'one size · sample', tag: 'Working', description: 'A sturdy leather harness for a trained working animal.' },
  { id: 'leather-leash', name: 'Leather dog lead', category: 'Working animals', price: 1000, unit: '1.8 m · sample', tag: 'Working', description: 'Sample lead. Confirm material and length with the maker.' }
];

const pets = [
  { id: 'aman', name: 'Aman', type: 'Working dog · adult', image: 'photo-1552053831-71594a27632d', note: 'A steady companion who enjoys a calm walk and simple tasks.' },
  { id: 'mimi', name: 'Mimi', type: 'Herd cat · young adult', image: 'photo-1573865526739-10659fec78a5', note: 'A curious cat who likes a sunny place to rest near the yard.' },
  { id: 'lomi', name: 'Lomi', type: 'Pack donkey · young', image: 'photo-1464226184884-fa280b87c399', note: 'A gentle donkey seeking a suitable, caring working home.' }
];

module.exports = { products, pets };
