const http = require("http");

const server = http.createServer((req,res)=>{
    res.end("response to http request By Port no:1234 dzvfgd");
});

server.listen(1234,'127.0.0.1',()=>{
    console.log("welcome to port no.1234");
});
