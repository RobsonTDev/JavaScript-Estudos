// JavaScript source code

let precoOriginal = 250;

function desconto(precoOriginal, percentual) {
    return precoOriginal - (precoOriginal * percentual) / 100;
}

const imposto = (acrescimoPercentual) => {
    let valorComDesconto = desconto(precoOriginal, 20);
    return valorComDesconto * (1 + acrescimoPercentual / 100);
}

function decisao() {
    if (imposto(10) > 200) {
        console.log(`O preço final ultrapassou 200 reais: valor final é ${imposto(10).toFixed(2)}`);
    } else {
        console.log(`O preço final não ultrapassou 200 reais: valor final é ${imposto(10).toFixed(2)}`);
    }
}

decisao();