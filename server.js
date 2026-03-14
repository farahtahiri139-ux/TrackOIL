const https = require('https');
const http  = require('http');
const fs    = require('fs');
const path  = require('path');

const args = process.argv.slice(2);
const portArg = args.indexOf('--port');
const HTTPS_PORT = portArg !== -1 ? parseInt(args[portArg+1]) : 443;
const HTTP_PORT  = HTTPS_PORT === 443 ? 80 : null;

const MIME = {
  '.html':'text/html; charset=utf-8', '.css':'text/css',
  '.js':'application/javascript',     '.json':'application/json',
  '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml',
  '.ico':'image/x-icon', '.woff2':'font/woff2',
};

function handler(req, res) {
  let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
  if (!path.extname(filePath)) filePath += '.html';
  fs.readFile(filePath, (err, data) => {
    if (err) {
      fs.readFile(path.join(__dirname, 'public', 'index.html'), (_, d) => {
        res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
        res.end(d);
      });
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, {'Content-Type': MIME[ext] || 'text/plain'});
    res.end(data);
  });
}

// HTTPS
const sslOpts = {
  key:  fs.readFileSync(path.join(__dirname, 'ssl', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, 'ssl', 'cert.pem')),
};

https.createServer(sslOpts, handler).listen(HTTPS_PORT, () => {
  console.log('\n\x1b[32m╔══════════════════════════════════════╗\x1b[0m');
  console.log('\x1b[32m║   🫒  TrackOIL Morocco — HTTPS Ready  ║\x1b[0m');
  console.log('\x1b[32m╚══════════════════════════════════════╝\x1b[0m');
  console.log(`\n\x1b[36m🔒 Ouvrir : https://localhost${HTTPS_PORT !== 443 ? ':' + HTTPS_PORT : ''}\x1b[0m`);
  console.log('\x1b[90m   (Acceptez le certificat auto-signé dans votre navigateur)\x1b[0m\n');
}).on('error', err => {
  if (err.code === 'EACCES') {
    console.error(`\x1b[31m⚠️  Port ${HTTPS_PORT} nécessite des droits admin.\x1b[0m`);
    console.error('\x1b[33m💡 Essayez : node server.js --port 8443\x1b[0m\n');
  } else { console.error(err); }
});

// HTTP → HTTPS redirect
if (HTTP_PORT) {
  http.createServer((req, res) => {
    res.writeHead(301, { Location: 'https://' + req.headers.host + req.url });
    res.end();
  }).listen(HTTP_PORT)
    .on('error', () => console.log('\x1b[90mℹ️  Port 80 indisponible (redirection HTTP désactivée)\x1b[0m'));
}
