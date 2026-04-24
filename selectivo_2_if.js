const leer = require("prompt-sync")();
function main() {

    console.log("Eleccion de casa en Hogwarts");
    console.log("Ingrese puntaje de examen: ");
    let puntaje = Number(leer());

    console.log("*** Casa asignada ***");
    console.log("Resultado del examen: ", puntaje);
    if (puntaje >= 90) {
        console.log("Bienvenido, valiente Gryffindor. Tu coraje es tu mayor fuerza. Enfrenta cada desafío con valentía, como lo haría Godric Gryffindor.");
    } else if (puntaje >= 70) {
        console.log("Bienvenido, valiente Hufflepuff. Tu coraje es tu mayor fuerza. Enfrenta cada desafío con valentía.");
    } else if (puntaje >= 50) {
        console.log("Bienvenido, valiente Ravenclaw. Tu coraje es tu mayor fuerza. Enfrenta cada desafío con valentía.");
    } else {
        console.log("Bienvenido, valiente Slytherin. Tu coraje es tu mayor fuerza. Enfrenta cada desafío con valentía.");
    }
}

main();




