// Métodos de manipulação de strings

let alfabeto = "abcdefghijklmnopqrstuvwxyz";
let tamanho = alfabeto.length;
let maiusculo = alfabeto.toUpperCase();
let minusculo = alfabeto.toLowerCase();

document.write(`<h1>Alfabeto: ${alfabeto} </h1>`);
document.write(`<h1>Alfabeto em maiúsculo: ${maiusculo} </h1>`);
document.write(`<h1>Tamanho do alfabeto: ${tamanho} </h1>`);

// Métodos de extração de strings
// slice() - extrai uma parte da string
let frutas = "banana, maçã, laranja, abacaxi, uva";
document.write(`<h1>Frutas: ${frutas} </h1>`);

let parte1 = frutas.slice(0, 12);
document.write(`<h1>Parte das frutas: ${parte1} </h1>`);

let frutasArray = frutas.split(", ");
document.write(`<h1>Quantidade de frutas: ${frutasArray.length} </h1>`);
// Substring() - extrai uma parte da string
let parte2 = frutas.substring(0, 12);
document.write(`<h1>Parte das frutas com substring: ${parte2} </h1>`);