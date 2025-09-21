async function getdata(){
    const url = "https://type.fit/api/quotes";
    const data = await fetch(url);
    const real = await data.json();
    console.log(data.length);
}

getdata();