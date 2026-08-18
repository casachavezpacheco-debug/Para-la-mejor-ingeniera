import readline from "readline"
const ax = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

ax.question("Ingrese su codigo de universidad (U20260000) :" , function(codigo){
    console.log(`${codigo.slice(0,3)}`)
    ax.close()
    return
})