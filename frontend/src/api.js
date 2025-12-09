import axios from 'axios';

// Replace with your Mac's LAN IP (run: ipconfig getifaddr en0)
export const API_BASE = 'http://192.168.1.5:5002/api';

export const api = axios.create({
  baseURL: 'http://localhost:5002/api'
});