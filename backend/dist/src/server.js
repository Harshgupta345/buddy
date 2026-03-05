"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const body_parser_1 = require("body-parser");
const routes_1 = require("./routes");
const errorHandler_1 = require("./utils/errorHandler");
dotenv_1.default.config();
function createApp() {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)({
        origin: process.env.FRONTEND_ORIGIN || '*',
        credentials: true
    }));
    app.use((0, body_parser_1.json)());
    app.use((0, morgan_1.default)('dev'));
    app.get('/health', (_req, res) => {
        res.json({ status: 'ok' });
    });
    app.use('/api', routes_1.apiRouter);
    app.use(errorHandler_1.errorHandler);
    return app;
}
