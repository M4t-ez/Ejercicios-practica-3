const leer = require("prompt-sync")();
function main() {
    let hpstudent = 350;
    let hpdementor = 1000;
    let correct=267;
    let incorrect=75;
    let turnos =5
    let input;
    let hechizo="Expecto Patronum".toLowerCase();
    

    for (let i = 0; i<turnos; i++){

    console.log("*** Iniciar simulacion ***");
    console.log("Turnos restantes:", (turnos-i));
    console.log("HP: Estudiante:",hpstudent," Dementor:",hpdementor);
    console.log("Usa el hechizo!:");
    let input=leer().trim().toLowerCase();
    if (input===hechizo) {
        console.log("correcto! acestas un golpe!");
        hpdementor -= correct;
        }
        else{
            console.log("incorrecto! el dementor te hace daño!");
            hpstudent -= incorrect
        } 
        if (hpdementor<=0) {
            console.log("GANASTE!has derrotado al dementor!");
            break;
        }  if (hpstudent<=0) {
            console.log("perdiste toda tu vida :C");
            break;
        } 

}
if (hpstudent > 0 && hpdementor > 0) {
    console.log("Empate! se han acabado los turnos y nadie a caido!");
}
}
main();