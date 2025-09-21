const BioData = {
  Name : "Monu",
  age : 21,
};

const Json = JSON.stringify(BioData);
console.log(Json);

const Jso = JSON.parse(Json);
console.log(Jso);