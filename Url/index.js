const http = require("http");
const url = require("url");
const server = http.createServer((req,res)=>{
    if(req.url == "/contact"){
        console.log("contact page");
        res.end("hello from contact");
    }
    else{
        console.log("wrong input");
    }
   res.end("hello from localhost 2321");
});

server.listen(2321,'127.0.0.1',()=>{
  console.log("hello from the other side");
});