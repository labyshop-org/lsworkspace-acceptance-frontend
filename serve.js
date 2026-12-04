const http = require("http");
const args = process.argv.slice(2);
const i = args.indexOf("--port");
const port = parseInt(i >= 0 ? args[i + 1] : process.env.PORT || "18802", 10);
const host = process.env.HOST || "127.0.0.1";
http.createServer((req, res) => { res.writeHead(200, {"Content-Type": "text/plain"}); res.end("acceptance frontend ok
"); })
  .listen(port, host, () => console.log("listening on " + host + ":" + port));
