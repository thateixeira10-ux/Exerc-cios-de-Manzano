// Ler dados
let cotacao = Number(prompt("Digite a cotação do dólar:"));
let dolares = Number(prompt("Digite a quantidade de dólares:"));

// Calcular valor em reais
let reais = dolares * cotacao;

// Mostrar resultado
alert("Valor em reais: R$ " + reais);