const http = require("http");
const net = require("net");

const PORT = process.env.PORT || 10000;
const CDP_HOST = "127.0.0.1";
const CDP_PORT = 9222;

const server = http.createServer((req, res) => {
  if (req.url === "/health" || req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", browser: "lightpanda", cdp: "ready" }));
    return;
  }

  // Forward HTTP CDP endpoints (like /json/version) to Lightpanda
  const proxyReq = http.request(
    { hostname: CDP_HOST, port: CDP_PORT, path: req.url, method: req.method, headers: req.headers },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
    }
  );
  proxyReq.on("error", () => {
    res.writeHead(502);
    res.end("Lightpanda CDP not ready");
  });
  req.pipe(proxyReq, { end: true });
});

// Forward WebSocket upgrades directly to Lightpanda's CDP server
server.on("upgrade", (req, socket, head) => {
  const upstream = net.connect(CDP_PORT, CDP_HOST, () => {
    upstream.write(
      `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n` +
      Object.entries(req.headers).map(([k, v]) => `${k}: ${v}`).join("\r\n") +
      "\r\n\r\n"
    );
    if (head && head.length) upstream.write(head);
    upstream.pipe(socket);
    socket.pipe(upstream);
  });

  upstream.on("error", () => socket.destroy());
  socket.on("error", () => upstream.destroy());
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server & CDP proxy listening on port ${PORT}`);
});
