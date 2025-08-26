
async function fetchdata(url) {
    try{
      const response = await fetch(url);
      const value = await response.json();
      return value ;
    }catch{
        console.log("page not found");
    }
}
async function getdata() {
    const charset = await fetchdata(`https://pokeapi.co/api/v2/pokemon/ditto`);
    const h = charset.height/10;
    const w = charset.weight/10;
        document.querySelector(".num").innerText=charset.id;
        document.querySelector(".name").innerText=charset.name;
        document.querySelector(".sprite").setAttribute("src",charset.sprites.front_default);
        document.querySelector(".height").innerText=`Ht ${h} m · Wt ${w}kg`;
        document.querySelector(".b1").innerText=charset.types[0].type.name;
        document.querySelector(".b1").classList.add(`type-${charset.types[0].type.name}`);
        document.querySelector(".b2").style.display="none";
}
 getdata();
 document.querySelector(".searchPokemon").addEventListener("click",async ()=>{
    const i = document.querySelector(".forg").value;
    const charset = await fetchdata(`https://pokeapi.co/api/v2/pokemon/${i}`);
    const he = charset.height/10;
    const we = charset.weight/10;
    document.querySelector(".num").innerText=charset.id;
    document.querySelector(".name").innerText=charset.name;
    document.querySelector(".sprite").setAttribute("src",charset.sprites.front_default);
    document.querySelector(".height").innerText=`Ht ${he} m · Wt ${we}kg`;
    if (charset.types[1]){
     document.querySelector(".b2").style.removeProperty("display");
     document.querySelector(".b1").innerText=charset.types[0].type.name;
     document.querySelector(".b1").classList.add(`type-${charset.types[0].type.name}`);
     document.querySelector(".b2").innerText=charset.types[1].type.name;
     document.querySelector(".b2").classList.add(`type-${charset.types[1].type.name}`);
    }else{
        document.querySelector(".b1").innerText=charset.types[0].type.name;
        document.querySelector(".b1").classList.add(`type-${charset.types[0].type.name}`);
    }
 })