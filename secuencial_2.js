const leer = require("prompt-sync")();
function main(){
console.log("ingresa cantidad de Estudiantes: ");
let estudiantes=Number(leer());
console.log("ingresa cantidad de estudiantes con varita: ");
let varitas=Number(leer());
console.log("cantidad de libros:");
let libros=Number(leer());
let total=(varitas*3)+(libros*2)
console.log ("*** Resumen de materiales ***");
console.log ("Estudiantes: ", estudiantes ) ;
console.log ("estudiantes con varita: ", varitas) ;
console.log ("cantidad de libros: ",libros);
console.log ("materiales necesarios: ",total);
}

main();
