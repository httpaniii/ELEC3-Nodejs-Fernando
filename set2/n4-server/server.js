// Name: Estifanie Fernando | Section: IV-BSIT B | Activity: N4 | Date: 2026-11-27

const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.end("<h1>Home</h1><p>Estifanie Fernando - IV-BSIT B</p>");
  } else if (req.url === "/about" && req.method === "GET") {
    res.statusCode = 200;
    res.end("<h1>About</h1><p>I am a BSIT student learning Node.js.</p>");
  } else if (req.url === "/contact" && req.method === "GET") {
    res.statusCode = 200;
    res.end("<h1>Contact</h1><p>Email: estifanie.fernando@example.com</p>");
  } else {
    res.statusCode = 404;
    res.end("<h1>404</h1><p>Page not found</p>");
  }
});

server.listen(8000, () => {
  console.log("Server running at http://localhost:8000");
});
