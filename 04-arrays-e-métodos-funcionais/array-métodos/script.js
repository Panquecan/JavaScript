const carros = ["Peugeot","Mobi","Ferrari","Dodge Ham","Celta"]
let tamanho = carros.length

let carrosTexto = carros.toString()

carros.push("Honda")
carros.pop();
carros.shift();
carros.unshift("Lamborghini")

Array.isArray(carros);