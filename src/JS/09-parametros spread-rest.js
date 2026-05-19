function listadoFrutas(fruta1, fruta2, ...todasfrutas)  {
    console.log("La fruta 1 es", fruta1);
    console.log("la fruta 2 es ", fruta2);
    console.log(todasfrutas);
}

//PARAMETROS REST
listadoFrutas("fresa", "cambur", "patilla", "durazno", "melon", "guayaba");


var frutas2 = ["mango", "uvas", "kiwi"]; //array
///parametros SPREAD //conviertp un arreglo en parametro
listadoFrutas(...frutas2, "fresa", "cambur", "patilla");

function marcaCarros(marca1, marca2, ...todas){
    console.log(marca1);
    console.log(marca2);
    console.log(todas);
}
marcaCarros("fiat", "audi", "mercedes", "chery");

let marcasNacionales=["orinoco", "sierra", "autana"];
marcaCarros(...marcasNacionales, "fiat", "audi", "mercedes", "chery");