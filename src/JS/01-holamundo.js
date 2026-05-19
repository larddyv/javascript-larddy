/*alert("hola mundo");*/
console.log("Estoy aprendiendo JavaScript");
var nombre= "Larddy";
var edad= "27";
console.log("Hola " + nombre + " y tienes " + edad + " años");

let num1= 15;
let num2= 70;
let suma = num1 + num2;
//forma antigua de escribir en consola
console.log("La suma de " +num1 + " mas " + num2 + " es igual a " + suma);
// template literales (forma nueva)
console.log(`La suma de ${num1} mas ${num2} es igual a ${suma}`);
console.log(`La suma de ${num1} mas ${num2} es igual a ${num1+num2}`);
console.log(`La resta de ${num1} menos ${num2} es igual a ${num1-num2}`);
console.log(`La multiplicacion de ${num1} por ${num2} es igual a ${num1*num2}`);
console.log(`La division de ${num1} entre ${num2} es igual a ${num1/num2}`);

let ciudad= "Caracas"; //inicializar una variable
console.log(ciudad);
ciudad= "San Juan"
console.log(ciudad);
var ciudad2= "Maracay";
console.log(ciudad2);
// Variables declaradas con var y let si se puede reasignar un nuevo valor
const pi= 3.14; //con const no se puede reaisignar un valor
console.log(pi);
