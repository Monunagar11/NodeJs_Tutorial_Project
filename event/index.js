const EventEmitter = require("events");

const event = new EventEmitter();

event.on("hello",()=>{
    console.log("hello from event");
});

event.on("hello",(sc,msg)=>{
    console.log(`hello from event 2 ${sc} ${msg}`);
});

event.on("hello",()=>{
    console.log("hello from event 3");
});

event.emit("hello",200,"ok");