
let bateria = 15;
let carregando = false;

if (bateria < 20 && carregando === false) {
    console.log("Modo economia ativado!");
} else if (carregando === true) {
    console.log(`Carregando... ${bateria}%`);
}

console.log(`Nível atual da bateria: ${bateria}%`);
