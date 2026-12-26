// JavaScript source code

let salarioBase = 2000;

const adicional = function (salarioBase, percentual) {
    return salarioBase * (1 + percentual / 100);
}

const descontoSalario = (percentualDesconto) => {
    let salarioComAdicional = adicional(salarioBase, 10);
    return salarioComAdicional - (salarioComAdicional * percentualDesconto) / 100;
}

function salarioFinal() {
    let salarioComDesconto = descontoSalario(5);

    if (salarioComDesconto >= 2000) {
       console.log("Seu salário ultrapassou 2.000 reais! " + salarioComDesconto);
    } else {
       console.log("Seu salário não atingiu os 2.000 reais. " + salarioComDesconto);
    }

}

salarioFinal();