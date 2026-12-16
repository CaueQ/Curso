let minutos = 135;
let mensalista = false;
let valor = 0;

if (mensalista) {
    valor = 0;
} else if (minutos <= 15) {
    valor = 0;
} else if (minutos <= 60) {
    valor = 8;
} else {
    let horasExtras = Math.ceil((minutos - 60) / 60);
    valor = 8 + (horasExtras * 3);
}

console.log(`${minutos} min: pague R$ ${valor.toFixed(2)}.`);