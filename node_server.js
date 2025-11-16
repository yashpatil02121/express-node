const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'ContentType': 'text/plain'});
    // res.end('Hello Node World!');

    if (req.url === '/home'){
        res.end('You are on Home page')
    } else if (req.url === '/about'){
        res.end('About Page');
    } else {
        res.end('Default Rsponse : 404 Not Found...')
    }
});

server.listen(3000, () => {
    console.log('Node server running...')
})