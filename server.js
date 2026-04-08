const express = require('express');
const server =express();

server.listen(3000);

server.use((req,res,next)=>{
    console.log('Uma pessoa acessou');
    next()
})
server.use((req,res,next)=>{
    req.resquestTime=Date.now();
    next();
})

server.get('/',(req,res)=>{
    res.sendFile('./VIEWS/home.html', {root:__dirname});
    console.log(req.resquestTime);
})

server.get('/manuela',(req,res)=>{
    res.sendFile('./VIEWS/manuela.html', {root:__dirname});
    console.log(req.resquestTime);
})

server.get('/rafael',(req,res)=>{
    res.sendFile('./VIEWS/rafael.html', {root:__dirname});
    console.log(req.resquestTime);
})

server.use((req,res)=>{
    res.status(404).sendFile('./VIEWS/404.html',{root:__dirname})
    console.log(req.resquestTime);
})