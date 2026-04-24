const leer = require("prompt-sync")();
function main() {
    let tipo;
    let mensaje;
    console.log("ingrese cant de nucleos: ");
    let id = Number(leer());
    switch (id) {
       
        case 0:
            tipo = "fenix"
            mensaje = "¡Excelente elección! Las varitas con núcleo de fénix son poderosas y leales."
            break;

        case 1:
            tipo = "unicornio"
            mensaje = "Las varitas con núcleo de unicornio son conocidas por su pureza y fuerza."
            break;

        case 2:
            tipo = "dragon"
            mensaje = "¡Cuidado! Las varitas con núcleo de dragón son poderosas pero pueden ser temperamentales."
            break;

        default:
            tipo = "desconocido"
            mensaje = "No reconocemos ese tipo de núcleo. Por favor, ingrese un núcleo válido."
            break;
    }
    console.log("*** Detalles de nucleo [", id,"] ",tipo," ***");
    console.log(mensaje);


}

main();