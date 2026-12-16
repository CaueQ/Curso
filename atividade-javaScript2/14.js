let categoria = "conforto";
let distancia = 12;
let horario = 18;

let taxaFixa = 0;
let precoKm = 0;

switch (categoria) {
    case "economico":
        taxaFixa = 5;
        precoKm = 1.80;
        break;

    case "conforto":
        taxaFixa = 7;
        precoKm = 2.40;
        break;

    case "premium":
        taxaFixa = 10;
        precoKm = 3.50;
        break;

    default:
        console.log("Categoria inválida.");
}

if (taxaFixa > 0) {
    let total = taxaFixa + (distancia * precoKm);

    if ((horario >= 7 && horario <= 9) ||
        (horario >= 17 && horario <= 19)) {
        total = total * 1.5;
    }

    if (total < 12) {
        total = 12;
    }

    console.log(`Valor da corrida: R$ ${total.toFixed(2)}`);
}