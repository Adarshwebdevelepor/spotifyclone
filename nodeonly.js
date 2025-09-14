const http = require("http");
const fs = require("fs");
const path = require("path");
const port = process.env.PORT || 3000;

const myserver = http.createServer((req, res) => {
    console.log("Request for:", req.url);

    let filePath = "";
    let contentType = "";

    // Route: / => send welcome message
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome to Spotify</h1>");
        return;
    }

    // Route: /spotify => send index.html
    if (req.url === "/spotify") {
        filePath = path.join(__dirname, "index.html");
        contentType = "text/html";
    } 
    else {
        // For other files like .css, .js, .jpg, etc.
        filePath = path.join(__dirname, req.url);
        const ext = path.extname(filePath);

        switch (ext) {
            case ".css":
                contentType = "text/css";
                break;
            case ".js":
                contentType = "application/javascript";
                break;
            case ".jpg":
            case ".jpeg":
                contentType = "image/jpeg";
                break;
            case ".png":
                contentType = "image/png";
                break;
            case ".gif":
                contentType = "image/gif";
                break;
            case ".html":
                contentType = "text/html";
                break;
            case ".mp3":
                contentType = "audio/mpeg";
                break;
            default:
                contentType = "application/octet-stream";
        }
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("404 Not Found");
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
        }
    });
});

myserver.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});
