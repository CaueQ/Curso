
let valorCompra = 129.9;
let frete = 0;
let total = 0;

if (valorCompra >= 150) {
    total = valorCompra;
    console.log("Você ganhou frete grátis!");
} else {
    frete = 19.90;
    total = valorCompra + frete;

    console.log(`Faltam R$ ${(150 - valorCompra).toFixed(2)} para ganhar frete grátis.`);
}

console.log(`Total: R$ ${total.toFixed(2)}`);

if (frete > 0) {
    console.log(`Frete de R$ ${frete.toFixed(2)}`);
}
