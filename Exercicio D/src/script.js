// Ler os dados
let tempo = Number(prompt("Digite o tempo gasto na viagem (horas):"));
let velocidade = Number(prompt("Digite a velocidade média (km/h):"));

// Calcular a distância
let distancia = tempo * velocidade;

// Calcular litros usados
let litrosUsados = distancia / 12;

// Mostrar resultados
alert("Velocidade média: " + velocidade + " km/h");
alert("Tempo gasto: " + tempo + " horas");
alert("Distância percorrida: " + distancia + " km");
alert("Litros de combustível usados: " + litrosUsados + " L");