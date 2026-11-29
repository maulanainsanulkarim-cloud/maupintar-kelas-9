import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './server/app.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL) {
  if (process.env.NODE_ENV !== 'production') {
    import('vite').then(async ({ createServer }) => {
      const viteServer = await createServer({
        server: { middlewareMode: true }
      });
      app.use(viteServer.middlewares);
      app.listen(Number(PORT), '0.0.0.0', () => {
        console.log(`Server running at http://localhost:${PORT}`);
      });
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
    app.listen(Number(PORT), '0.0.0.0', () => {
      console.log(`Production server running at http://localhost:${PORT}`);
    });
  }
}

export default app;
