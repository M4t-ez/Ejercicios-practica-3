const leer = require("prompt-sync")();
function main() {
    let hechizo1 = "Wingardium leviosa"
    let hechizo2 = "Expelliarmus"
    let input;
    console.log("*** Iniciar simulacion ***");
    for (let i = 0; i <= 1; i++) {
        console.log("Escribe Correctamente el hechizo tenes hasta que te quedes sin intentos:");
        input = leer().trim().toLowerCase();
        if (input == hechizo1.toLowerCase() || input == hechizo2.toLowerCase()) {
            console.log("correcto!");
            break;

        }
        else {
            console.log("error te quedan ",(1-i)," intentos");
            if (i == 1) {
                console.log("perdiste!!!!! looser")

            }
        }

    }

}
main();


