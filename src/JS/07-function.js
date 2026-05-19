//function suma(n1,n2=n3){

   







function porPantalla(n1, n2) {
    suma += "la suma de dos numeros es: " + (n1 + n2);
    document.getElementById ("suma").innerHTML = suma;

    resta += "la resta de los numeros es: " +(n1 - n2)
    document.getElementById ("resta").innerHTML = resta;

    multi += "la multiplicacionde dos numeros es: " + n1 * n2;
    document.getElementById ("multiplicacion").innerHTML = multiplicacion;

    divi += "la division de dos numeros es: " + n1 / n2;
    document.getElementById ("division").innerHTML = division;
}

function calculadora(n1, n2, mostrar = false) {
    //conjunto de instrucciones que va a ejecutar esta funcion

    if (mostrar == false) {
        porConsola(n1, n2);
    } else {
        porPantalla(n1, n2);
    }
    return true; 
}
calculadora(5, 10, false);