"use strict";

var n1 = parseInt(prompt("introduce un numeroo 1", 0));
var n2 = parseInt(prompt("introduce un numero 2", 0));
//parseInt convierte en un entero lo que estor recibiendo en el promt
console.log(n1, n2)
console.log(`la suma es ${n1 +n2}`);
console.log(`la multiplicacion de ${n1} por ${n2} es ${n1 * n2}`);
console.log(`la division de ${n1} entre ${n2} es ${n1 / n2}`);
console.log(`la resta de ${n1} entre ${n2} es ${n1 - n2}`);


if (n1 > n2) {
    n1 > n2
    console.log("El numero " + n1+ "es MAYOR QUE" + n2);
    console.log("El numero " + n2 + "es MENOR QUE" +n1);
} else if (n1 === n2) {
    console.log("Los numeros son iguales");
} else {
    console.log("El numero" + n2 + "Es MAYOR QUE " +n1)
}