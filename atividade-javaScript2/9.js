let codigo = "X2";
let quantidade = 2;
let produto = "";
let preco = 0;

switch (codigo) {
    case "X1":
        produto = "X-Burguer";
        preco = 18;
        break;

    case "X2":
        produto = "X-Salada";
        preco = 21;
        break;

    case "X3":
        produto = "X-Tudo";
        preco = 27;
        break;

    case "S1":
        produto = "Suco natural";
        preco = 9;
        break;

    default:
        console.log("Código desconhecido!");
}

if (preco > 0) {
    let total = preco * quantidade;
    console.log(`${quantidade}x ${produto} = R$ ${total.toFixed(2)}`);
}