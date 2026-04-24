const leer = require("prompt-sync")();

function main() {

    console.log("Hola ingresa tu edad: ");
    let edad = Number(leer());


    console.log("*** Verificacion de compra ***");
    console.log("Edad: ", edad);

    if (edad < 14) {
        console.log("volvé en ", 14 - edad, "años!");
        console.log("solo a partir de los 14 años se puede comprar en esta tienda");

    } else {
        console.log("Busquemos una varita! Alguna te puede estar esperando desde hace tiempo!");
    }
}
main();


