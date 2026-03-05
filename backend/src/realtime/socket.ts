import type { Server, Socket } from 'socket.io';
import { logger } from '../utils/logger';

interface ChatMessagePayload {
  groupId: string;
  senderId: string;
  content: string;
}

export function initSocket(io: Server) {
  io.on('connection', (socket: Socket) => {
    logger.info('Client connected', { socketId: socket.id });

    socket.on('join-room', (roomId: string) => {
      socket.join(roomId);
      logger.debug('Socket joined room', { socketId: socket.id, roomId });
    });

    socket.on('chat-message', (payload: ChatMessagePayload) => {
      io.to(payload.groupId).emit('chat-message', payload);
    });

    socket.on('expense-updated', (groupId: string) => {
      io.to(groupId).emit('expense-updated', { groupId });
    });

    socket.on('disconnect', () => {
      logger.info('Client disconnected', { socketId: socket.id });
    });
  });
}

