let dia = "quarta";

switch (dia.toLowerCase()) {
    case "segunda":
    case "terça":
    case "quarta":
    case "quinta":
    case "sexta":
        console.log("Academia aberta das 6h às 23h.");
        break;

    case "sábado":
        console.log("Academia aberta das 8h às 14h.");
        break;

    case "domingo":
        console.log("Academia fechada.");
        break;

    default:
        console.log("Dia inválido.");
}