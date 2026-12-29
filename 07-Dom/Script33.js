// JavaScript source code

const valorTotal = (a, b, c) => (a + b + c);

const desconto = function (percentualDesconto) {
    let somaProdutos = valorTotal(200, 180, 250);

    if (somaProdutos > 500) {
        let valorComDesconto = somaProdutos - (somaProdutos * percentualDesconto) / 100;
        console.log(`Você ganhou um desconto de ${percentualDesconto}%. Valor final com desconto: ${valorComDesconto}`);
    } else {
        console.log(`Você não atingiu o valor necessário para conseguir o desconto. valor total: ${somaProdutos}`);
    }
    if (somaProdutos >= 400) {
        console.log(`Sua compra atingiu 400 reais. Agradecemos a preferência. O valor total dos produtos sem desconto é: ${somaProdutos}`);
    }
}
desconto(15);

  

        


    
