const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.write('Hello programmer');
        res.write('What are you doing?');
        res.end();
    } else if (req.url === '/about') {
        res.write('This is about us page');
        res.end();
    } else {
        res.write('Page not found');
        res.end();
    }
});

server.listen(3000);

console.log('Listening on port 3000');
