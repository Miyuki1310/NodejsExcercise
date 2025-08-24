const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    const url = req.url;
    if(url== "/"){  
        fs.readFile("hello.txt", "utf-8", (err, data) => {
            if(err){
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Internal Server Error');
            } else {
                res.writeHead(200, {'Content-Type': 'text/plain'});
                console.log(data);
                
                res.end(data);
            }
        })
    }
})

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});