import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { createApp } from './server';
import { initSocket } from './realtime/socket';
import { logger } from './utils/logger';

dotenv.config();

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || '';

if (!MONGO_URI) {
  logger.error('MONGO_URI is not set');
  process.exit(1);
}

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info('Connected to MongoDB');

    const app = createApp();
    const server = http.createServer(app);
    const io = new SocketIOServer(server, {
      cors: {
        origin: process.env.FRONTEND_ORIGIN || '*',
        methods: ['GET', 'POST']
      }
    });

    initSocket(io);

    server.listen(PORT, () => {
      logger.info(`Travel Buddies backend listening on port ${PORT}`);
    });
  } catch (err) {
    logger.error('Failed to start server', { error: err });
    process.exit(1);
  }
}

start();

