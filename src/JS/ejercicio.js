let nombre = prompt("Ingresa tu nombre");

let edad = parseInt(prompt("Ingresa tu edad"));

console.log("tu nombre es: " + (nombre) + " tu edad es: "  + (edad));

//let result=`tu nombre es ${nombre} y tienes ${edad}`;
//document.getElementById("nombre").innerHTML=result

function porPantalla(nombre , edad) {
nombre+=`tu nombre es ${nombre} y tienes ${edad}`;
document.getElementById("nombre").innerHTML=nombre;
document.getElementById("edad").innerHTML=edad;
}
