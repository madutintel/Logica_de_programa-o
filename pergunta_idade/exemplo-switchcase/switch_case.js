let dia = prompt("Digite o dia da semana: ").toLowerCase().trim();
let diadasemana;
switch (dia){
    case "segunda":
        diadasemana = "Começo da semana";
        break;
    case "sexta":
        diadasemana = "Fim de semana chegando!";
        break; 
    case "sábado":
    case "domingo":    
        diadasemana = "É dia de descanso!";
        break;

    default:
    diadasemana = "Dia normal da semana";
}

document.writeln(`
    <h1>Hoje é ${dia}</h1>;
    <h2> ${diadasemana} </h2>
    <p><button onclick="location.reload()">Novo dia</button></p>
    `);