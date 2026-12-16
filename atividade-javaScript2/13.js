let saldo = 1500;
let valorSaque = 300;
let sacadoHoje = 400;
let limiteDiario = 1000;

let restante = limiteDiario - sacadoHoje;

if (valorSaque <= 0) {
    console.log("O valor precisa ser maior que zero.");

} else if (valorSaque % 10 !== 0) {
    console.log("O valor precisa ser múltiplo de 10.");

} else if (valorSaque > saldo) {
    console.log("Saldo insuficiente.");

} else if (valorSaque > restante) {
    console.log("Limite diário excedido.");

} else {
    saldo = saldo - valorSaque;
    sacadoHoje = sacadoHoje + valorSaque;

    console.log("Saque aprovado!");
    console.log(`Novo saldo: R$ ${saldo.toFixed(2)}`);
}

console.log(`Ainda pode sacar hoje: R$ ${Math.max(0, restante).toFixed(2)}`);