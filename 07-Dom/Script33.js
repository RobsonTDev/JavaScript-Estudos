// JavaScript source code

const valorTotal = (a, b, c) => (a + b + c);

const desconto = function (percentualDesconto) {
    let somaProdutos = valorTotal(200, 180, 250);

    if (somaProdutos > 500) {
        let valorComDesconto = somaProdutos - (somaProdutos * percentualDesconto) / 100;

        console.log(`Você ganhou um desconto de ${percentualDesconto}% valor final com desconto: ${valorComDesconto}`);

        if (somaProdutos >= 400) {
            console.log(`Parabéns você gastou mais de 400 reais em nossa loja. valor gasto: ${somaProdutos}`);

        }
    } else {
        console.log(`O valor não atingiu o mínimo necessário para receber desconto. valor: ${somaProdutos.toFixed(2)}`);
    }
        return valorComDesconto;
}
desconto(15);

        


    
