import http from 'http';

const server = http.createServer((req, res) => {
    //res.setHeader('Content-Type', 'text/plain');
    //res.end('<h1>Hello World</h1>');

    res.writeHead(500,{'Content-Type':'application/json'});
    res.end(JSON.stringify({message:'Internal Server Error'}));
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});