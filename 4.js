import readline from "readline"

const ax = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

ax.question("Ingrese el nombre: ", function(nombre){
    ax.question("Ingrese el apellido: ", function(apellido){
        ax.question("Ingrese el año de ingreso: ", function(año){
            ax.question("Ingrese la cuota mensual: ", function(cuota){

                let añoNumero = Number(año)
                let añoTexto = añoNumero.toString()
                let cuotaNumero = Number(cuota)

                console.log(`Nombre y apellido: ${nombre.toUpperCase()} ${apellido.toUpperCase()}`)
                console.log(`Primeras 3 letras del apellido: ${apellido.slice(0,3)}`)
                console.log(`Últimos 2 dígitos del año: ${añoTexto.slice(-2)}`)
                console.log(`Cuota mensual: $${cuotaNumero.toFixed(2)}`)

                ax.close()
                return
            })
        })
    })
})