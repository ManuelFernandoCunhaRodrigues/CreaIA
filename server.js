import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const port = process.env.PORT || 3000;
const root = path.dirname(fileURLToPath(import.meta.url));

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function resolvePath(urlPath) {
  const safePath = urlPath === "/" ? "/index.html" : urlPath;
  return path.join(root, safePath);
}

http
  .createServer((request, response) => {
    const filePath = resolvePath(request.url.split("?")[0]);
    const fallbackPath = path.join(root, "index.html");

    fs.readFile(filePath, (error, content) => {
      if (error) {
        fs.readFile(fallbackPath, (fallbackError, fallbackContent) => {
          if (fallbackError) {
            response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
            response.end("Erro ao carregar a aplicação.");
            return;
          }

          response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          response.end(fallbackContent);
        });
        return;
      }

      const extension = path.extname(filePath).toLowerCase();
      response.writeHead(200, {
        "Content-Type": mimeTypes[extension] || "application/octet-stream",
      });
      response.end(content);
    });
  })
  .listen(port, () => {
    console.log(`CreaIA MVP disponível em http://localhost:${port}`);
  });
