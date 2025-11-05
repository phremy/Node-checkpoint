// server.js
const http = require("http");

const server = http.createServer((req, res) => {
  // Pour toutes les routes on renvoie la même réponse (exercice simple)
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>Hello Node !!!!</h1>\n");
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
