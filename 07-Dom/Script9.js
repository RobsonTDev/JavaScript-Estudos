
// JavaScript source code

let descontoLiberado = false;

let clienteCadastrado = true;

let pontosCliente = 100;

if (clienteCadastrado && pontosCliente >= 100) {
    descontoLiberado = true;
}
if (descontoLiberado) {
    console.log("O seu desconto foi liberado!");
}
else {
    console.log("Desconto não liberado.");
}




let clienteCadastrado = true; 

let pontosCliente = 150;

let descontoLiberado = false;

if (clienteCadastrado) {

    if (pontosCliente >= 100) {
        descontoLiberado = true;
    } else {
        console.log("Pontos insuficientes para receber o desconto.");
    }
    if (descontoLiberado) {
        console.log("O desconto foi liberado!");
    }
} else {
    console.log("Cliente não cadastrado, por favor realize o cadastro.");
}


let contaAtiva = true;

let senhaCorreta = false;

let acessoAutorizado = false;

let senhaDigitada = 1542;

if (contaAtiva) {

    if (senhaDigitada === 1542) {
        senhaCorreta = true;
        acessoAutorizado = true;
    } else {
        console.log("Senha incorreta.");
    }
    if (senhaCorreta && acessoAutorizado) {
        console.log("Acesso liberado! Seja bem vindo a nossa plataforma de estudos!");
    }
} else {
    console.log("Sua conta está inativa. Por favor reative sua conta.");
}
        

        




