
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import brandRoutes from './routes/brand.js';
import intelligenceRoutes from './routes/intelligence.js';
import instagramRoutes from './routes/instagram.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/brand', brandRoutes);
app.use('/api/intelligence', intelligenceRoutes);
app.use('/api/instagram', instagramRoutes);

app.get('/', (req, res) => {
    res.send('Brand Intelligence API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
