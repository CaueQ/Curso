let idade = 25;
let dia = "sábado";
let estudante = true;
let sessao3D = true;

let preco = 0;
let meiaEntrada = false;
let valido = true;

if (idade < 0 || !Number.isInteger(idade)) {
    console.log("Idade inválida.");
    valido = false;
}

if (valido) {
    switch (dia.toLowerCase()) {
        case "segunda":
        case "terça":
        case "quinta":
            preco = 30;
            break;

        case "quarta":
            preco = 20;
            break;

        case "sexta":
        case "sábado":
        case "domingo":
            preco = 36;
            break;

        default:
            console.log("Dia inválido.");
            valido = false;
    }
}

if (valido) {

    // Crianças menores de 3 anos não pagam
    if (idade < 3) {
        preco = 0;

    } else {

        // Quarta-feira não tem meia-entrada
        if (dia.toLowerCase() !== "quarta") {

            if (idade < 12 || idade >= 60 || estudante) {
                meiaEntrada = true;
            }
        }

        if (meiaEntrada) {
            preco = preco / 2;
        }
    }

    // Sessão 3D acrescenta R$ 6, sem desconto
    if (sessao3D) {
        preco = preco + 6;
    }

    console.log(`Valor do ingresso: R$ ${preco.toFixed(2)}`);
}