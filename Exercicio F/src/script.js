// Ler valores
let A = prompt("Digite o valor de A:");
let B = prompt("Digite o valor de B:");

// Variável auxiliar para troca
let temp = A;
A = B;
B = temp;

// Mostrar valores trocados
alert("Novo valor de A: " + A);
alert("Novo valor de B: " + B);