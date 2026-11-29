import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './server/app.ts';

const currentDir =
  typeof import.meta !== 'undefined' && typeof import.meta.url === 'string' && import.meta.url.length > 0
    ? path.dirname(fileURLToPath(import.meta.url))
    : process.cwd();
const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL && !process.env.NETLIFY && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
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
    const distPath = path.resolve(currentDir, 'dist');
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
