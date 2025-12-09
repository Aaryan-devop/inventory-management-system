const express = require('express');
const router = express.Router();
const InventoryItem = require('../models/InventoryItem');

// List items with optional search/filter
router.get('/', async (req, res) => {
  const q = req.query.q || '';
  const type = req.query.type || '';
  const filter = {};
  if (q) filter.drugName = { $regex: q, $options: 'i' };
  if (type) filter.drugType = type;
  const items = await InventoryItem.find(filter).sort({ drugName: 1 });
  res.json(items);
});

// Create
router.post('/', async (req, res) => {
  const item = await InventoryItem.create(req.body);
  req.io.emit('inventory:created', item);
  res.status(201).json(item);
});

// Update
router.put('/:id', async (req, res) => {
  const item = await InventoryItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ error: 'Not found' });
  req.io.emit('inventory:updated', item);
  res.json(item);
});

// Delete
router.delete('/:id', async (req, res) => {
  const item = await InventoryItem.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  req.io.emit('inventory:deleted', { id: req.params.id });
  res.json({ ok: true });
});

// Sell (atomic inc/dec)
router.post('/:id/sell', async (req, res) => {
  const qty = Number(req.body.qty || 1);
  if (qty <= 0) return res.status(400).json({ error: 'Invalid quantity' });

  const item = await InventoryItem.findOneAndUpdate(
    { _id: req.params.id, stocksPresent: { $gte: qty } },
    { $inc: { stocksPresent: -qty, stocksSoldThisMonth: qty } },
    { new: true }
  );
  if (!item) return res.status(400).json({ error: 'Insufficient stock' });

  req.io.emit('inventory:sold', { id: item._id, qty, item });
  res.json(item);
});

module.exports = router;