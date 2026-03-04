const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    const filePath = path.join(__dirname, 'index.html');

    fs.readFile(filePath, (err, data) => {
        if (err){
            res.writeHead(500)
            res.end("Server Error")
            return
        }

        res.writeHead(200, {'Content-Type': 'text/html'})
        res.end(data)
    })
})

server.listen(3000)