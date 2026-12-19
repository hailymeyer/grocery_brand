import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

const ALLOWED_STATIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/cast.js', 'cast.js'],
  ['/firebase-config.js', 'firebase-config.js'],
  ['/questions.json', 'questions.json'],
  ['/products.json', 'products.json'],
]);

for (const [route, file] of ALLOWED_STATIC_FILES) {
  app.get(route, (_req, res) => {
    if (file === 'questions.json' || file === 'products.json' || file === 'index.html') {
      res.set('Cache-Control', 'no-store');
    }
    res.sendFile(path.join(__dirname, file));
  });
}

app.get('/qrcode.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules/qrcode-generator/dist/qrcode.js'));
});

app.use(
  '/img',
  express.static(path.join(__dirname, 'img'), {
    fallthrough: false,
    dotfiles: 'deny',
    setHeaders: (res) => {
      res.set('Cache-Control', 'no-store');
    },
  })
);

app.use((req, res) => {
  if (req.method === 'GET' && !path.extname(req.path)) {
    res.sendFile(path.join(__dirname, 'index.html'));
    return;
  }
  res.status(404).send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`Grocery Guesser listening on http://${HOST}:${PORT}`);
});
