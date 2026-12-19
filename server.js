// Railway용 최소 정적 서버: 루트(/)에서 교육 웹앱10.html을 제공합니다.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const APP_FILE = path.join(__dirname, "교육 웹앱10.html");

http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405).end();
      return;
    }
    if (url === "/" || url === "/index.html" || url === "/교육 웹앱10.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      if (req.method === "HEAD") return res.end();
      fs.createReadStream(APP_FILE).pipe(res);
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
  })
  .listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));
