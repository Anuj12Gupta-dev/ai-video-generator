import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { checkConnection } from './db/index.js';
// Load env vars
dotenv.config({ path: path.resolve(__dirname, '../.env') });
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Looma Backend is running');
});
app.get('/health', async (req, res) => {
    const dbStatus = await checkConnection();
    res.json({
        status: 'ok',
        database: dbStatus ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString(),
    });
});
app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    await checkConnection();
});
//# sourceMappingURL=index.js.map