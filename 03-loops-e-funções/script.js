
function seCumprimentar() {
    const nome = document.getElementById("nome").value;
    document.getElementById("cumprimento").innerText = `<h1>Olá, eu sou ${nome}!</h1>`;
}

function adicao(a, b) {
    return a + b;
}

let soma = adicao(5, 10);
let soma2 = adicao(20, 30);
let soma3 = adicao(100, 200);
