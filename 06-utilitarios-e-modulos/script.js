const Data = new Date();
const dia = Data.getDate();
document.getElementById('dia').innerHTML = dia;
const NomeMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const mes = NomeMes[Data.getMonth()];
document.getElementById('mes').innerHTML = mes;
const ano = Data.getFullYear();
document.getElementById('ano').innerHTML = ano;