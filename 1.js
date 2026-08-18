import readline from "readline"
const ax = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

ax.question("Ingrese su nombre completo :" , function(nombre){
    console.log(`${nombre.toUpperCase()}`)
    console.log(`${nombre.toLowerCase()}`)
    ax.close()
    return
})