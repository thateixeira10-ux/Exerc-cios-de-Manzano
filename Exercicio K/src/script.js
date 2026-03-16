let cotacao = parseFloat(prompt("Digite a cotação do dólar:"));
let reais = parseFloat(prompt("Digite o valor em reais:"));

let dolares = reais / cotacao;

alert("Valor em dólar: " + dolares.toFixed(2));