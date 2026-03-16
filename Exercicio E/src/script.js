// Ler os dados
let valor = Number(prompt("Digite o valor da prestação:"));
let taxa = Number(prompt("Digite a taxa de juros (%):"));
let tempo = Number(prompt("Digite o tempo de atraso:"));

// Calcular a prestação em atraso
let prestacao = valor + (valor * taxa / 100) * tempo;

// Mostrar resultado
alert("Valor da prestação em atraso: R$ " + prestacao);