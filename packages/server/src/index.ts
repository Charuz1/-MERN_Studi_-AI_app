import express from 'express';
import cors from 'cors';
import { aiRoutes } from './routes/ai.routes';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MERN Studio AI Local Server is running' });
});

app.listen(port, () => {
  console.log(`Local server listening on port ${port}`);
});
