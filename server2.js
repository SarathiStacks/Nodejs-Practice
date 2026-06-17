import {createServer} from 'http';

const users=[
    {id:1,name:'John'},
    {id:2,name:'Jane'},
    {id:3,name:'Doe'}
];

//logger middleware
const logger=(req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
}
const jsonMiddleware=(req,res,next)=>{
    res.setHeader('Content-Type','application/json');
    next();
}

const server = createServer((req, res) => {
    logger(req,res,()=>{
        jsonMiddleware(req,res,()=>{
            if(req.method==='GET' && req.url==='/users'){
            res.writeHead(200,{'Content-Type':'application/json'});
            res.write(JSON.stringify(users));
            res.end();
        }})})});


server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});