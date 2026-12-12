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



