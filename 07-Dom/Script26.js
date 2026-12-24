// JavaScript source code


const desconto = function (a, b) {
    return a - (a * b) / 100;
}

let resultado1 = desconto(300, 15);

let resultado2 = desconto(180, 10);

console.log(resultado1);

console.log(resultado2);
