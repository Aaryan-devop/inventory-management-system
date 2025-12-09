const mongoose = require('mongoose');

const InventoryItemSchema = new mongoose.Schema({
  drugName: { type: String, required: true, index: true },
  drugType: { type: String, required: true }, // tablet, syrup, injection, etc.
  mrp: { type: Number, required: true, min: 0 },
  costPrice: { type: Number, required: true, min: 0 },
  stocksPresent: { type: Number, required: true, min: 0, default: 0 },
  stocksSoldThisMonth: { type: Number, required: true, min: 0, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('InventoryItem', InventoryItemSchema);