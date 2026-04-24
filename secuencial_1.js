const leer = require("prompt-sync")();
function main(){
console.log("ingresa cantidad de raices de mandragora: ");
let raices=Number(leer());
console.log("ingresa cantidad de escarabajos de ojos de tigre: ");
let escarabajos=Number(leer());
let total=raices+escarabajos
console.log ("*** Resumen de ingredientes ***");
console.log ("Raices de mandrágora: ", raices ) ;
console.log ("escarabajos de ojo de tigre: ", escarabajos) ;
console.log ("Total de ingredientes: ",total); 
}

main ();