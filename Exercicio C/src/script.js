// Ler os valores
let raio = Number(prompt("Digite o raio da lata:"));
let altura = Number(prompt("Digite a altura da lata:"));

// Calcular o volume
let volume = Math.PI * Math.pow(raio, 2) * altura;

// Mostrar o resultado
alert("O volume da lata de óleo é: " + volume);