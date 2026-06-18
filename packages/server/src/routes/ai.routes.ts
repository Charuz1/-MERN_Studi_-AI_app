import { Router, Request, Response } from 'express';
import OpenAI from 'openai';

export const aiRoutes = Router();

aiRoutes.post('/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, apiKey } = req.body;

    if (!apiKey) {
      res.status(400).json({ error: 'OpenAI API key is required' });
      return;
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview", // or gpt-3.5-turbo
      messages: [
        { role: "system", content: "You are an expert MERN stack developer and AI assistant for the MERN Studio AI IDE. Provide concise, accurate code snippets and architectural advice." },
        { role: "user", content: message }
      ],
      temperature: 0.7,
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (error: any) {
    console.error('OpenAI Error:', error.message);
    res.status(500).json({ error: 'Failed to generate response', details: error.message });
  }
});
