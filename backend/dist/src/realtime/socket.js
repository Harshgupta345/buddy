"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initSocket = initSocket;
const logger_1 = require("../utils/logger");
function initSocket(io) {
    io.on('connection', (socket) => {
        logger_1.logger.info('Client connected', { socketId: socket.id });
        socket.on('join-room', (roomId) => {
            socket.join(roomId);
            logger_1.logger.debug('Socket joined room', { socketId: socket.id, roomId });
        });
        socket.on('chat-message', (payload) => {
            io.to(payload.groupId).emit('chat-message', payload);
        });
        socket.on('expense-updated', (groupId) => {
            io.to(groupId).emit('expense-updated', { groupId });
        });
        socket.on('disconnect', () => {
            logger_1.logger.info('Client disconnected', { socketId: socket.id });
        });
    });
}
