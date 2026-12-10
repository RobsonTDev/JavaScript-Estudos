// JavaScript source code
let temperaturas = [22, 31, 28, 35, 19, 33, 26, 38, 24, 30, 17, 36];

let quantDiasSuperior30 = 0;

let tempIguaisOuMaiores30 = [];

let quantDiasMenos30 = 0;

let maiorTemperatura = temperaturas[0];

let menorTemperatura = temperaturas[0];

let somaTemperaturas = 0;

for (let i = 0; i < temperaturas.length; i++) {

    somaTemperaturas += temperaturas[i];

    if (temperaturas[i] >= 30) {
        quantDiasSuperior30++;
        tempIguaisOuMaiores30.push(temperaturas[i]);
    }
    if (temperaturas[i] < 30) {
        quantDiasMenos30++;
    }
    if (temperaturas[i] > maiorTemperatura) {
        maiorTemperatura = temperaturas[i];
    }
    if (temperaturas[i] < menorTemperatura) {
        menorTemperatura = temperaturas[i];
    }
}
let media = somaTemperaturas / temperaturas.length;

console.log("Foram analisados " + temperaturas.length + " Dias.");
console.log(quantDiasSuperior30 + " Dias tiveram temperaturas igual ou superior a 30 °C.");
console.log(quantDiasMenos30 + " Dias tiveram temperaturas inferior a 30 °C.");
console.log("A maior temperatura registrade foi: " + maiorTemperatura);
console.log("A menor temperatura registrada foi: " + menorTemperatura);
console.log("A média de temperatura durante os 12 dias foi: " + media);
console.log("O registro de todas as temperaturas iguais ou maiores que 30 foram: " + tempIguaisOuMaiores30.join(", "));

