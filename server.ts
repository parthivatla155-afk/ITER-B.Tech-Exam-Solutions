import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import dotenv from 'dotenv';
import { GoogleGenAI, createPartFromUri, createUserContent } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const ASSETS_DIR = path.join(ROOT_DIR, 'public', 'assets', 'aistudio');
const CACHE_DIR = path.join(ROOT_DIR, '.solution-cache');
const GEMINI_MODEL = 'gemini-4-hydrogen';

interface UploadedFileEntry {
  uri: string;
  name: string;
  uploadedAt: number;
}

const uploadedFilesCache = new Map<string, UploadedFileEntry>();

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function listPdfFiles(): Promise<string[]> {
  const entries = await fs.readdir(ASSETS_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
    .map((entry) => entry.name)
    .sort();
}

function makeCacheKey(filename: string, prompt: string): string {
  return crypto.createHash('sha256').update(`${filename}::${prompt.trim()}`).digest('hex').slice(0, 24);
}

async function ensureGeminiFileUri(ai: GoogleGenAI, filename: string, fullPath: string): Promise<string> {
  const cached = uploadedFilesCache.get(filename);
  const twentyHoursMs = 20 * 60 * 60 * 1000;
  if (cached && Date.now() - cached.uploadedAt < twentyHoursMs) {
    return cached.uri;
  }

  let fileMeta = await ai.files.upload({
    file: fullPath,
    config: {
      mimeType: 'application/pdf',
      displayName: filename,
    },
  });

  let attempts = 0;
  while (fileMeta.state === 'PROCESSING' && attempts < 30) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    if (!fileMeta.name) break;
    fileMeta = await ai.files.get({ name: fileMeta.name });
    attempts += 1;
  }

  if (fileMeta.state === 'FAILED') {
    throw new Error(`Gemini file processing failed for ${filename}.`);
  }

  if (!fileMeta.uri || !fileMeta.name) {
    throw new Error(`Gemini file upload did not return a valid URI for ${filename}.`);
  }

  uploadedFilesCache.set(filename, {
    uri: fileMeta.uri,
    name: fileMeta.name,
    uploadedAt: Date.now(),
  });

  return fileMeta.uri;
}

async function startServer() {
  await fs.mkdir(CACHE_DIR, { recursive: true });

  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/papers', async (_req, res) => {
    try {
      const files = await listPdfFiles();
      const details = await Promise.all(
        files.map(async (filename) => {
          const stat = await fs.stat(path.join(ASSETS_DIR, filename));
          return {
            filename,
            sizeBytes: stat.size,
            assetUrl: `/assets/aistudio/${filename}`,
          };
        }),
      );
      res.json({ papers: details });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to list PDF files.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/solutions-cache/:filename', async (req, res) => {
    try {
      const { filename } = req.params;
      const allowed = await listPdfFiles();
      if (!allowed.includes(filename)) {
        res.status(404).json({ error: 'Unknown paper filename.' });
        return;
      }

      const entries = await fs.readdir(CACHE_DIR);
      const items: Array<{ key: string; prompt: string; markdown: string; updatedAt: string }> = [];
      for (const entry of entries) {
        if (!entry.endsWith('.json')) continue;
        try {
          const raw = await fs.readFile(path.join(CACHE_DIR, entry), 'utf8');
          const parsed = JSON.parse(raw) as {
            filename: string;
            prompt: string;
            markdown: string;
            updatedAt: string;
          };
          if (parsed.filename === filename) {
            items.push({
              key: entry.replace(/\.json$/, ''),
              prompt: parsed.prompt,
              markdown: parsed.markdown,
              updatedAt: parsed.updatedAt,
            });
          }
        } catch {
          // Ignore malformed cache entries
        }
      }
      items.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
      res.json({ filename, cachedSolutions: items });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to read solution cache.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/solve', async (req, res) => {
    try {
      const body = req.body as { filename?: unknown; prompt?: unknown; forceRefresh?: unknown };
      const filename = typeof body.filename === 'string' ? body.filename.trim() : '';
      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      const forceRefresh = body.forceRefresh === true;

      if (!filename || !prompt) {
        res.status(400).json({ error: 'Both filename and prompt are required.' });
        return;
      }

      if (prompt.length > 2000) {
        res.status(400).json({ error: 'Prompt is too long (max 2000 characters).' });
        return;
      }

      const allowed = await listPdfFiles();
      if (!allowed.includes(filename)) {
        res.status(404).json({ error: 'Requested PDF file was not found in the archive.' });
        return;
      }

      const cacheKey = makeCacheKey(filename, prompt);
      const cachePath = path.join(CACHE_DIR, `${cacheKey}.json`);

      if (!forceRefresh) {
        try {
          const existing = await fs.readFile(cachePath, 'utf8');
          const parsed = JSON.parse(existing) as { markdown: string; updatedAt: string };
          if (parsed.markdown) {
            res.json({
              markdown: parsed.markdown,
              cached: true,
              model: GEMINI_MODEL,
              updatedAt: parsed.updatedAt,
            });
            return;
          }
        } catch {
          // Cache miss; continue to Gemini solve
        }
      }

      const ai = getAiClient();
      const fullPath = path.join(ASSETS_DIR, filename);
      const fileUri = await ensureGeminiFileUri(ai, filename, fullPath);

      const systemInstruction = [
        'You are a university engineering professor preparing official end-semester answer keys for ITER (Siksha O Anusandhan).',
        'Examine the attached PDF carefully, including scanned tables, circuit diagrams, graphs, code snippets, and equations.',
        'Format all mathematical equations with KaTeX-compatible LaTeX ($...$ for inline math, $$...$$ for display math).',
        'Use clean Markdown headings, Markdown truth/data tables, and fenced code blocks (python, verilog, asm, c) where appropriate.',
        'Show complete step-by-step derivations, final numerical/boolean answers, and verify every step.',
        'If a question refers to a specific set, page, or question number in the user prompt, focus accurately on that exact part of the PDF.',
      ].join(' ');

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: createUserContent([
          createPartFromUri(fileUri, 'application/pdf'),
          `PDF File: ${filename}\n\nRequest: ${prompt}`,
        ]),
        config: {
          systemInstruction,
        },
      });

      const markdown = response.text?.trim();
      if (!markdown) {
        res.status(502).json({ error: 'Model returned an empty response.' });
        return;
      }

      const payload = {
        filename,
        prompt,
        markdown,
        model: GEMINI_MODEL,
        updatedAt: new Date().toISOString(),
      };
      await fs.writeFile(cachePath, JSON.stringify(payload, null, 2), 'utf8');

      res.json({
        markdown,
        cached: false,
        model: GEMINI_MODEL,
        updatedAt: payload.updatedAt,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate solution from PDF.';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(ROOT_DIR, 'public')));
    app.use(express.static(path.join(ROOT_DIR, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(ROOT_DIR, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
