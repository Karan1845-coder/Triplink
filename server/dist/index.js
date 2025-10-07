"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const auth_1 = __importDefault(require("./routes/auth"));
const profile_1 = __importDefault(require("./routes/profile"));
const requests_1 = __importDefault(require("./routes/requests"));
const recommend_1 = __importDefault(require("./routes/recommend"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
const io = new socket_io_1.Server(server, {
    cors: { origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true },
});
app.use((0, cors_1.default)({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', auth_1.default);
app.use('/api/profile', profile_1.default);
app.use('/api/requests', requests_1.default);
app.use('/api/recommend', recommend_1.default);
async function start() {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri)
        throw new Error('MONGODB_URI missing');
    await mongoose_1.default.connect(mongoUri);
    io.on('connection', (socket) => {
        socket.on('chat:message', (msg) => {
            io.emit('chat:message', msg);
        });
        socket.on('disconnect', () => { });
    });
    const port = Number(process.env.PORT || 4000);
    server.listen(port, () => console.log(`server listening on ${port}`));
}
start().catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map