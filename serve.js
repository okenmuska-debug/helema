const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const BASE = __dirname;

const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

http.createServer((req, res) => {
  let filePath = path.join(BASE, req.url.split('#')[0].split('?')[0]);
  if (filePath === BASE || filePath === BASE + path.sep) filePath = path.join(BASE, 'index.html');
  const ext = path.extname(filePath);
  res.setHeader('Access-Control-Allow-Origin', '*');
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain' });
    res.end(data);
  });
  console.log(req.method, req.url);
}).listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});
