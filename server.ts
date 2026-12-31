import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const ASSETS_DIR = path.join(ROOT_DIR, 'public', 'assets', 'aistudio');

async function listPdfFiles(): Promise<string[]> {
  const entries = await fs.readdir(ASSETS_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
    .map((entry) => entry.name)
    .sort();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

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
