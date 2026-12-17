// Minimal fake Telegram Bot API for e2e tests. Records sendMessage calls.
import http from "node:http";

const port = Number(process.env.MOCK_TG_PORT || 4010);
let messages = [];
let fail = false;

http
  .createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const json = (code, data) => {
        res.writeHead(code, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
      };
      if (req.url === "/__messages" && req.method === "GET") return json(200, messages);
      if (req.url === "/__reset" && req.method === "POST") {
        messages = [];
        fail = false;
        return json(200, { ok: true });
      }
      if (req.url === "/__fail" && req.method === "POST") {
        fail = true;
        return json(200, { ok: true });
      }
      const m = req.url?.match(/^\/bot([^/]+)\/sendMessage$/);
      if (m && req.method === "POST") {
        // a lead whose name contains FAILME simulates a Telegram outage (parallel-safe)
        if (fail || body.includes("FAILME")) return json(500, { ok: false, description: "mock failure" });
        messages.push({ token: m[1], ...JSON.parse(body || "{}") });
        return json(200, { ok: true, result: { message_id: messages.length } });
      }
      if (req.url === "/" ) return json(200, { ok: true });
      json(404, { ok: false });
    });
  })
  .listen(port, "127.0.0.1", () => console.log(`mock telegram on ${port}`));
