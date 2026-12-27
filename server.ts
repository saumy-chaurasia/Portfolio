import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { answerSaumyOffline } from './src/data/saumyKnowledge.ts';
import {
  buildOnlineSystemPrompt,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_URL,
} from './src/data/portfolioFacts.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const ONLINE_SYSTEM_PROMPT = buildOnlineSystemPrompt();

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage || rawMessage.length > 1000) {
      res.status(400).json({ error: 'Please provide a question under 1000 characters.' });
      return;
    }

    const requestedMode = req.body?.mode === 'offline' ? 'offline' : 'online';

    // If client requested offline mode or server has no Gemini key:
    if (requestedMode === 'offline' || !ai) {
      const fallback = answerSaumyOffline(rawMessage);
      res.json({
        reply: fallback.reply,
        outOfScope: fallback.outOfScope,
        source: 'offline',
        sources: [],
      });
      return;
    }

    // Online Mode: Live AI chatbot with web search and research
    try {
      let reply = '';
      const sources: Array<{ url: string; title?: string }> = [];

      try {
        const interaction = await ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          input: rawMessage,
          system_instruction: ONLINE_SYSTEM_PROMPT,
          tools: [{ type: 'google_search' }],
          store: false,
        });

        reply = interaction.output_text?.trim() || '';

        // Extract grounded web citations
        for (const step of interaction.steps ?? []) {
          if (step.type === 'model_output') {
            for (const block of step.content ?? []) {
              if (block.type === 'text') {
                for (const ann of block.annotations ?? []) {
                  if (ann.type === 'url_citation' && ann.url) {
                    if (!sources.some((s) => s.url === ann.url)) {
                      sources.push({
                        url: ann.url,
                        title: ann.title || new URL(ann.url).hostname.replace(/^www\./, ''),
                      });
                    }
                  }
                }
              }
            }
          }
        }
      } catch {
        // If search tool hits quota or fails, fall back to core Gemini live generation
        const fallbackGen = await ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          input: rawMessage,
          system_instruction: ONLINE_SYSTEM_PROMPT,
          store: false,
        });
        reply = fallbackGen.output_text?.trim() || '';
      }

      if (reply) {
        res.json({
          reply,
          sources,
          source: 'gemini-online',
          outOfScope: false,
        });
        return;
      }
    } catch (onlineErr) {
      console.warn('Gemini online error, falling back to offline portfolio engine:', onlineErr);
    }

    // Fall back to offline portfolio knowledge engine
    const fallback = answerSaumyOffline(rawMessage);
    res.json({
      reply: fallback.reply,
      outOfScope: fallback.outOfScope,
      source: 'offline',
      sources: [],
    });
  });

  app.get('/api/resume', (_req, res) => {
    const relAsset = RESUME_PDF_URL.replace(/^\/+/, '');
    const candidates = [
      path.join(__dirname, 'public', relAsset),
      path.join(__dirname, 'dist', relAsset),
    ];
    const resumeFile = candidates.find((candidate) => fs.existsSync(candidate));
    if (!resumeFile) {
      res.status(404).send('Resume PDF not found.');
      return;
    }
    res.download(resumeFile, RESUME_DOWNLOAD_NAME);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
