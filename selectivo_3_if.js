const leer = require("prompt-sync")();
function main() {
    let man = "mandrágora";
    let bubo = "bubotuber";
    let vale = "valeriana";
    let WW = "whomping willow";
    let pp;
    console.log("ingrese planta presentada:");
    console.log("1-Mandrágora");
    console.log("2-Valeriana ");
    console.log("3-Bubotuber ");
    console.log("4-Whomping Willow");
    console.log("5-otro");

    let planta = leer();
    if (planta == 1) {
        pp = man
    } else if (planta == 2) {
        pp = bubo
    } else if (planta == 3) {
        pp = vale
    } else if (planta == 4) {
        pp = WW
    } else {
        pp = "otro"
    }
    console.log("*** Revisión de planta adquirida ***");
    console.log("planta presentada:", pp);
    if (planta == 1 || planta == 2) {
        console.log("Buen ejemplar, toma asiento para iniciar el examen!");

    } else if (planta == 3 || planta == 4) {
        console.log("No es posible iniciar el examen con esta planta peligrosa!");
    } else {
        console.log("NO ACEPTADA");

    }
}

main();