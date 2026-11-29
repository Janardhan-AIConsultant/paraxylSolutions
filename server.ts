import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { runGuardedChat, type ChatTurn } from './src/server/chatEngine';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

function validatePythonBackendUrl(rawUrl?: string): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'paraxyl-web',
      pythonBackendConfigured: Boolean(validatePythonBackendUrl(process.env.PYTHON_CHATBOT_URL)),
      redisConfigured: Boolean(process.env.REDIS_URL?.trim()),
    });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const body = req.body as { message?: unknown; history?: unknown };
      if (typeof body?.message !== 'string') {
        res.status(400).json({ error: 'A text message is required.' });
        return;
      }

      const message = body.message.trim();
      if (message.length === 0 || message.length > 2000) {
        res.status(400).json({ error: 'Message must be between 1 and 2000 characters.' });
        return;
      }

      const history: ChatTurn[] = Array.isArray(body.history)
        ? body.history
            .filter(
              (item): item is ChatTurn =>
                Boolean(item) &&
                typeof item === 'object' &&
                ((item as ChatTurn).role === 'user' || (item as ChatTurn).role === 'assistant') &&
                typeof (item as ChatTurn).content === 'string'
            )
            .slice(-10)
            .map((item) => ({
              role: item.role,
              content: item.content.slice(0, 1500),
            }))
        : [];

      const pythonBackendUrl = validatePythonBackendUrl(process.env.PYTHON_CHATBOT_URL);
      if (pythonBackendUrl) {
        const upstream = await fetch(`${pythonBackendUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, history }),
        });

        const data = await upstream.json();
        res.status(upstream.status).json(data);
        return;
      }

      const result = await runGuardedChat(message, history);
      res.json(result);
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      if (errMsg === 'MISSING_GEMINI_API_KEY') {
        res.status(503).json({
          error:
            'Assistant is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets to enable live chat.',
        });
        return;
      }

      if (errMsg.includes('API_KEY_INVALID') || errMsg.includes('PERMISSION_DENIED')) {
        res.status(502).json({
          error:
            'The configured Gemini API key could not be authenticated. Please verify it in Settings > Secrets.',
        });
        return;
      }

      if (errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429')) {
        res.status(429).json({
          error: 'Assistant quota limit reached right now. Please try again shortly or use the quote form.',
        });
        return;
      }

      console.error('Chat route error:', error);
      res.status(500).json({
        error: 'Unable to process chat enquiry right now. Please use the quote form or email support@paraxyl.com.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const isCloudRunPreview = Boolean(
      process.env.K_SERVICE || process.env.APP_URL?.includes('run.app')
    );
    const hmrDisabled = process.env.DISABLE_HMR === 'true' || isCloudRunPreview;

    if (hmrDisabled) {
      app.get('/@vite/client', (_req, res) => {
        res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== '.' && url[0] !== '/')) return url;
  const pathname = url.replace(/[?#].*$/, '');
  return \`\${pathname}?\${queryToInject}\`;
}
export class ErrorOverlay extends HTMLElement {}
`);
      });
    }

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: hmrDisabled ? false : { server: httpServer },
        hmr: !hmrDisabled,
        watch: hmrDisabled ? null : {},
      },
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
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Paraxyl server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
