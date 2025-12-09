import { io } from 'socket.io-client';

// Match the backend host/IP and port
export const socket = io('http://localhost:5002', {
  transports: ['websocket'],
});