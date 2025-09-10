/*
Luiz otavio miranda tem 30 anos, pesa 84 kg
tem 1.80 de altura e seu IMC e de 25.000998
luiz otavio nasceu em 1980
 */

const nome = 'Luiz Otavio';
const sobrenome = 'Miranda';
const peso = 84;
const altura = 1.80;
let imc
imc  = peso / (altura * altura);
let anoNascimento = 1980;
let idade = 2021 - anoNascimento;

console.log(nome,sobrenome, "tem", idade, "anos", "pesa", peso, "kg", "tem", altura, "de altura", "e seu IMC e de", imc, "" );
console.log(`${nome} ${sobrenome} tem, ${idade} anos e pesa ${peso} kg tem ${altura} de altura e seu IMC e de ${imc}`)
console.log(nome, "nasceu em",anoNascimento)