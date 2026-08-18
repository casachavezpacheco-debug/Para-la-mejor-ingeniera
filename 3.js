import readline from "readline"
const ax = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

ax.question("Ingrese 8 digitos:" , function(digitos){
    console.log(`Numeros ingresados : ${digitos.toUpperCase()}`)
      console.log(`${digitos.toString().slice(0,4)}`)
    ax.close()
    return
})