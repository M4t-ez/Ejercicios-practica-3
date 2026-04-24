const leer = require("prompt-sync")();
function main(){

console.log("ingresa cantidad de ingredientes magicos:");
let cantidad = Number(leer());
console.log("ingresa tiempo en minutos:");
let tiempo = Number (leer());
let cantidadValida = cantidad >=5 && cantidad <=10;
let tiempoValido = tiempo === 180;
let apto = cantidadValida && tiempoValido;
console.log("*** Resultado de preparacion ***");
console.log("cantidad dentro del rango:", cantidadValida);
console.log("tiempo de preparacion exacto:", tiempoValido);
console.log("Apto para consumo:", apto);
}

main();