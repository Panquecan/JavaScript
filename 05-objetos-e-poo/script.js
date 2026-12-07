const Pessoa = {
  nome: 'João',
  idade: 30,
  altura: 1.75,
  saudacao: function() {
    document.write(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e minha altura é ${this.altura}m.`);
  }
}
Pessoa.saudacao();

class Carro {
    constructor(nome, modelo, ano, cor) {
        this.nome = nome;
        this.modelo = modelo;
        this.ano = ano;
        this.cor = cor;
        this.barulho = function() {
            document.write(`Vrum vrum! IOOOO!`);
        };
    }
}
const Bublebee = new Carro();
Bublebee.nome = 'Camaro';
Bublebee.modelo = 'Transformers';
Bublebee.ano = 2015;
Bublebee.cor = 'Amarelo';
Bublebee.barulho();

const OptimusPrime = new Carro();
OptimusPrime.nome = 'Caminhão carreta';
OptimusPrime.modelo = 'Transformers';
OptimusPrime.ano = 2010;
OptimusPrime.cor = 'Vermelho e Azul';

document.write(`${Bublebee.cor}`)