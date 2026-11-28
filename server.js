// Minimal fixture app: two pages, one form, one link. Used to give the QA
// journey mapper something to explore inside the sandbox.
const http = require('http');
const pages = {
  '/': `<html><head><title>Lab Home</title></head><body>
    <h1>Security Lab</h1>
    <a href="/about">About</a>
    <a href="/form">Form</a>
    <button id="counter" onclick="document.getElementById('out').textContent='clicked'">Click</button>
    <p id="out">idle</p>
  </body></html>`,
  '/about': `<html><head><title>About</title></head><body>
    <h1>About this lab</h1><a href="/">Home</a>
  </body></html>`,
  '/form': `<html><head><title>Form</title></head><body>
    <h1>Contact</h1>
    <form method="post" action="/submit">
      <input name="email" type="email" placeholder="email" />
      <input name="message" placeholder="message" />
      <button type="submit">Send</button>
    </form>
    <a href="/">Home</a>
  </body></html>`,
};
http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/submit') {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end('<html><body><h1>Thanks</h1><a href="/">Home</a></body></html>');
    return;
  }
  const body = pages[req.url];
  if (body) { res.writeHead(200, { 'content-type': 'text/html' }); res.end(body); }
  else { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('not found'); }
}).listen(3000, () => console.log('lab listening on 3000'));
