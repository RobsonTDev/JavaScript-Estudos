// JavaScript source code

let idade = 17;

if (idade >= 18) {
    console.log("Maior de idade!");
}
else {
    console.log("Você é menor de idade");
}



let nota = 6;

if (nota >= 7) {
    console.log("Aprovado!");
}
else if (nota >= 5 && nota < 7) {
    console.log("Recuperação!");
}
else {
    console.log("Reprovado!");
}



let usuarioLogado = true;

let administrador = false;

if (usuarioLogado) {
    if (administrador) {
        console.log("Acesso administrativo liberado!")
    }
    else {
        console.log("Você não possui acesso administrativo.")
    }
}
else {
    console.log("Faça login para continuar.")
}

let nota = 6;

if (nota < 0 || nota > 10) {
    console.log("Nota Inválida!");
}
else {

    if (nota >= 7) {
        console.log("Aprovado!");
    }
    else if (nota >= 5) {
        console.log("Recuperação!");
    }
    else {
        console.log("Reprovado!")
    }
}


let nota = 8;

let situacao = nota >= 7 ? "Aprovado" : "Reprovado";

console.log(situacao);


let numero = 13;

let resultado = numero % 2 === 0 ? "Par" : "Ímpar";

console.log(resultado);


let valorCompra = 150;

let mensagem = valorCompra >= 100 ? "Desconto aplicado!" : "Sem desconto.";

console.log(mensagem);



let dia = 5;

switch (dia) {
    case 1:
        console.log("Domingo")
        break;

    case 2:
        console.log("Segunda-feira")
        break;

    case 3:
        console.log("Terça-feira")
        break;

    case 4:
        console.log("Quarta-feira")
        break;

    case 5:
        console.log("Quinta-feira")
        break;

    case 6:
        console.log("Sexta-feira")
        break;

    case 7:
        console.log("Sabado")
        break;

    default:
        console.log("Dia inválido.")
        break
}


let numero1 = 20;
let numero2 = 5;
let operacao = "*";

switch (operacao) {

    case "*":
        console.log(numero1 * numero2)
        break;

    case "/":
        console.log(numero1 / numero2)
        break;

    case "+":
        console.log(numero1 + numero2)
        break;

    case "-":
        console.log(numero1 - numero2)
        break;

    default:
        console.log("Operação inválida.")
}


let opcao = 2;

switch (opcao) {

    case 1:
        console.log("Consultar preços")
        break;

    case 2:
        console.log("Consultar estoque")
        break;

    case 3:
        console.log("Falar com atendente")
        break;

    case 4:
        console.log("Encerrar atendimento")
        break;

    default:
        console.log("Opção inválida.")
}

let contador = 1;

while (contador <= 10) {
    console.log(contador)

    contador++
}

let contador = 10;

while (contador >= 0) {
    console.log(contador)

    contador--;
}
alert("Fim da contagem!")


let contador = 1;

let soma = 0;

while (contador <= 5) {
    console.log(contador)
    soma += contador;

    contador++
}
alert("A soma de todos os números é: " + soma);


let contador = 1;
let soma = 0;

while (contador <= 10) {
    console.log(contador);

    //Significa que é par
    if (contador % 2 === 0) {
        soma += contador;
    }

    contador++;
}
alert("A soma dos números pares encontrados é: " + soma);

let contador = 1;

do {
    console.log(contador);
    contador++;
} while (contador <= 5);
console.log("Fim do loop!");

let senha;

do {
    senha = prompt("Digite sua senha: ");
} while (senha !== "1234");
if (senha === "1234") {
    console.log("Acesso permitido!");
}


let senha;

do {
    senha = prompt("Digite sua senha: ");
} while (senha !== "1234");
console.log("Acesso permitido");


let idade;

do {
    idade = parseInt(prompt("Digite sua idade: "));
} while (idade !== 35);
console.log("Idade correta!");


for (let i = 1; i <= 10; i++) {

    console.log(i);
}


for (let i = 10; i >= 0; i--) {
    console.log(i);
}

let soma = 0;

for (let i = 1; i <= 10; i++) {

    soma += i;

} console.log(soma);


let somaPares = 0;

for (let i = 1; i <= 20; i++) {

    if (i % 2 === 0) {
        somaPares += i;
    }
}
console.log(somaPares);



let pares = [];

let impares = [];

let somaPares = 0;

let somaImpares = 0;

for (let i = 1; i <= 30; i++) {

    if (i % 2 === 0) {
        pares.push(i);
        somaPares += i;
    } else {
        impares.push(i);
        somaImpares += i;
    }
}
console.log("A quantidade de números pares encontrados é: " + pares.length + " E a soma dos números pares é: " + somaPares);
console.log("A quantidade de números ímpares encontrados é: " + impares.length + " E a soma dos números ímpares é: " + somaImpares);

    

