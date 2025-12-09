require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const morgan = require('morgan');
const { connect } = require('./lib/db');
const inventoryRoutes = require('./routes/inventoryRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET','POST','PUT','PATCH','DELETE'] }
});

// Attach io to requests so routes can emit
app.use((req, _, next) => { req.io = io; next(); });

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

connect(process.env.MONGO_URI, process.env.DB_NAME).catch(err => {
  console.error('Mongo error:', err);
  process.exit(1);
});

// Routes
app.use('/api/items', inventoryRoutes);

// Socket.IO events
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => console.log('Client disconnected:', socket.id));
});

const PORT = process.env.PORT || 5002;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running at http://0.0.0.0:${PORT}`);
});