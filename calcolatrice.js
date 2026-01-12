import promptSync from "prompt-sync"
const input = promptSync()

function somma(x, y) {
    return x + y
}

function differenza(x, y) {
    return x - y
}

function prodotto(x, y) {
    return x * y
}

function quoziente(x, y) {
    return x / y
}

function avviaCalcolatrice() {
    let num1 = parseFloat(input("Inserisci il valore A: "))
    let num2 = parseFloat(input("Inserisci il valore B: "))

    while (true) {
        console.log("\nSeleziona un'operazione:")
        console.log("+) addizione")
        console.log("-) sottrazione")
        console.log("*) moltiplicazione")
        console.log("/) divisione")
        console.log("0) termina")

        let sceltaUtente = input("Scelta: ")

        switch (sceltaUtente) {
            case "+":
                console.log(`${num1} + ${num2} = ${somma(num1, num2)}`)
                break
            case "-":
                console.log(`${num1} - ${num2} = ${differenza(num1, num2)}`)
                break
            case "*":
                console.log(`${num1} * ${num2} = ${prodotto(num1, num2)}`)
                break
            case "/":
                console.log(`${num1} / ${num2} = ${quoziente(num1, num2)}`)
                break
            case "0":
                console.log("Programma terminato.")
                return
            default:
                console.log("Operazione non valida.")
        }
    }
}

avviaCalcolatrice()