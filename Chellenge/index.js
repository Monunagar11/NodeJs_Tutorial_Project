const fs = require("fs");

//fs.mkdirSync("ChFiles");

//fs.writeFileSync("ChFiles/TRail.txt","Hello kp");
//fs.renameSync("ChFiles/TRail.txt","ChFiles/Trail.txt");
const read = fs.readFileSync("ChFiles/Trail.txt","utf-8");
console.log(read); 