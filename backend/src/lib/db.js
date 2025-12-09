const mongoose = require('mongoose');

async function connect(uri, dbName) {
  await mongoose.connect(uri, { dbName });
  console.log(`MongoDB connected to ${dbName}`);
}

module.exports = { connect };