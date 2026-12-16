let consumo = 180;
let bandeira = "amarela";

let valorKwh = 0;
let adicional = 0;

if (consumo <= 100) {
    valorKwh = consumo * 0.60;
} else if (consumo <= 200) {
    valorKwh = consumo * 0.80;
} else {
    valorKwh = consumo * 1.00;
}

switch (bandeira) {
    case "verde":
        adicional = 0;
        break;

    case "amarela":
        adicional = 10;
        break;

    case "vermelha":
        adicional = 25;
        break;

    default:
        console.log("Bandeira tarifária inválida!");
}

if (bandeira === "verde" || bandeira === "amarela" || bandeira === "vermelha") {
    let total = valorKwh + adicional;
    console.log(`Total da conta: R$ ${total.toFixed(2)}`);
}