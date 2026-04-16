import 'dotenv/config';
import express from 'express';
import { apiKeyMiddleware } from './middleware/apiKey';
import notifyRouter from './routes/notify';

const app = express();
app.use(express.json());
app.use(apiKeyMiddleware);

app.use('/notify', notifyRouter);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
