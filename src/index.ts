import 'dotenv/config';
import express, { Request, Response } from 'express';
import { sendSlackMessage } from './slack';

const app = express();
app.use(express.json());

app.post('/notify', async (req: Request, res: Response) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).json({
      error: 'Request body saknas',
      required: { text: 'string' },
      example: { text: 'Hej från Postman!' },
    });
    return;
  }

  const { text } = req.body;

  if (!text || typeof text !== 'string' || text.trim() === '') {
    res.status(400).json({
      error: 'Fältet "text" saknas eller är tomt',
      received: req.body,
    });
    return;
  }

  try {
    await sendSlackMessage(text);
    res.json({ success: true, message: 'Notification sent to Slack' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Slack error:', message);
    res.status(500).json({ error: 'Failed to send Slack notification' });
  }
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
