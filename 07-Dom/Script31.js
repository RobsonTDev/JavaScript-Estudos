// JavaScript source code
const valoresProdutos = [150, 120, 100];

const soma = valoresProdutos.reduce((acumulador, atual) => acumulador + atual, 0);

function desconto(percentual) {
    if (soma > 300) {
      return soma - (soma * percentual) / 100;
    }
}

const decisao = function () {
    let valorComDesconto = desconto(10);

    if (valorComDesconto >= 250) {
        console.log(`O valor final é maior ou igual a 250 reais: o valor é ${valorComDesconto} reais!`);
    } else {
        console.log(`O valor final é menor que 250 reais: o valor é ${valorComDesconto} reais!`);

    }
}
decisao();