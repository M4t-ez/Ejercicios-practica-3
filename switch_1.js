const leer = require("prompt-sync")();
function main() {
    console.log("ingresa pocion:");
    console.log("1-felix felicis, 2-polvo de flu, 3-pocion multijugos o escriba el nombre de su pocion");    
    let pocion=leer();

switch (pocion) {
        case "1":
        case "felix felicis":
            console.log("Es extremadamente compleja y peligrosa.");
            break;

        case "2":
        case "polvo de flu":

            console.log("Es compleja pero util en la red de transportacion.");
            break;

        case "3":
        case "pocion multijugos":
            console.log("Es complicada pero muy util para transformaciones temporales.");
            break;

        default:
            console.log("No tenemos informacion sobre esa pocion en nuestros registros.");
    }
}

main();