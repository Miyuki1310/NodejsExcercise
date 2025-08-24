const http = require('http');
const https = require('https');
function getData(url) {
    return new Promise((resolve, reject) => {
        http.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                const jsonData = JSON.parse(data);
                resolve(data);
            });
        }).on('error', (err) => {
            reject(err);
        });
    })
}

module.exports = { getData };