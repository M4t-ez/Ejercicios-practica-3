const leer = require("prompt-sync")();
function main() {
    let hechizo;
    console.log("ingrese nivel de hechizo (1 o 2): ");
    let nivel = Number(leer());
    switch (nivel) {
        case 1:
            console.log("ingrese codigo de hechizo");
            hechizo = leer();

            switch (hechizo) {
                case "3245":
                    console.log(" Wingardium Leviosa");

                    break;

                case "2312":
                    console.log("expeliarmus");

                    break;

                default:
                    console.log("hechizo no disponible")

                    break;
            }



            break;

        case 2:
            console.log("ingrese codigo de hechizo");
            hechizo = leer();
            switch (hechizo) {
                case "5231":
                    console.log("Expecto Patronum");

                    break;

                case "0124":
                    console.log("Avada Kedavra");

                    break;


                default:
                    console.log("hechizo no disponible")


                    break;
            }




            break;

        default:
            console.log("nivel no disponible");
            break;
    }
}

main();