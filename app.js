const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end("Привет, Октагон!");
});
app.get('/static', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <html>
      <head>
        <title>Hello</title>
      </head>
      <body>
        Octagon NodeJS Test
      </body>
    </html>
  `);
});
app.get('/dynamic', (req, res) => {
  const { a, b, c } = req.query;
  const aNum = parseFloat(a);
  const bNum = parseFloat(b);
  const cNum = parseFloat(c);
  if (a === undefined || b === undefined || c === undefined ||
      isNaN(aNum) || isNaN(bNum) || isNaN(cNum)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(`
      <html>
        <head>
          <title>Error</title>
        </head>
        <body>
          Error
        </body>
      </html>
    `);
  }
  const result = (aNum * bNum * cNum) / 3;
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <html>
      <head>
        <title>Calculated</title>
      </head>
      <body>
        ${result}
      </body>
    </html>
  `);
});
app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
