// JavaScript source code
let contaAtiva = true;

let produtoDisponivel = true;

let pagamentoAprovado = false;

let compraFinalizada = false;

if (contaAtiva) {

    if (produtoDisponivel) {
        if (pagamentoAprovado) {
            compraFinalizada = true;
        } else {
            console.log("Pagamento não aprovado.");
        }
    } else {
        console.log("Produto indisponível!");
    }
    if (compraFinalizada) {
        console.log("Compra concluída com sucesso!");
    }
} else {
    console.log("Sua conta não está ativa, por favor realize a ativação da sua conta.");
}


let produtos = ["Arroz", "Feijão", "Macarrão"];

produtos.push("Café");

produtos.push("Açúcar");

produtos.pop();

console.log(produtos);
console.log(produtos.length);


let fila = ["Carlos", "Mariana", "Roberto", "Ana"];

fila.shift();

fila.unshift("João");

fila.shift();

console.log(fila);
console.log(fila.length);

let linguagens = ["JavaScript", "Python", "Java", "C++", "PHP"];

linguagens.splice(2, 1);
linguagens.splice(2, 1, "C#");

linguagens.push("TypeScript");
console.log(linguagens);
console.log(linguagens.length);








