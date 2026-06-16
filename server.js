import http from 'http';
import fs from 'fs/promises';

//get current path

const server = http.createServer((req, res) => {
    try{
        if(req.method==='GET'){
                if(req.url==='/'){
        res.writeHead(200,{'Content-Type':'text/html'});
        res.end('<h1>homepage</h1>');
    }
    else if(req.url==='/about'){
        res.writeHead(200,{'Content-Type':'text/html'});
        res.end('<h1>about page</h1>');
    }
    else{
        res.writeHead(404,{'Content-Type':'text/html'});
        res.end('<h1>page not found</h1>');
    }
        }else{
            throw new Error('Unsupported HTTP method');
        }
    }
    catch(error){
        console.error('Error occurred:', error);
        res.writeHead(500,{'Content-Type':'text/html'});
        res.end('<h1>Internal Server Error</h1>');
    }


    console.log(req.url)
    console.log(req.method)
    
});



server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});