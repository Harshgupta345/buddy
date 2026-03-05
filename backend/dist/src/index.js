"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const server_1 = require("./server");
const socket_1 = require("./realtime/socket");
const logger_1 = require("./utils/logger");
dotenv_1.default.config();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || '';
if (!MONGO_URI) {
    logger_1.logger.error('MONGO_URI is not set');
    process.exit(1);
}
async function start() {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        logger_1.logger.info('Connected to MongoDB');
        const app = (0, server_1.createApp)();
        const server = http_1.default.createServer(app);
        const io = new socket_io_1.Server(server, {
            cors: {
                origin: process.env.FRONTEND_ORIGIN || '*',
                methods: ['GET', 'POST']
            }
        });
        (0, socket_1.initSocket)(io);
        server.listen(PORT, () => {
            logger_1.logger.info(`Travel Buddies backend listening on port ${PORT}`);
        });
    }
    catch (err) {
        logger_1.logger.error('Failed to start server', { error: err });
        process.exit(1);
    }
}
start();
