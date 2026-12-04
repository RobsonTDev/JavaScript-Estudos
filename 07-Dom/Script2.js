let linguagens = ["JavaScript", "Python", "Java", "C#"];

for (let i = 0; i < linguagens.length; i++) {

    let linguagem = linguagens[i];
    
    console.log(linguagem);
}

let numeros = [10, 20, 30, 40, 50];

let soma = 0;

for (let i = 0; i < numeros.length; i++) {

    soma += numeros[i];
}
console.log("A soma dos números é: " + soma);




let valores = [5, 12, 8, 21, 4, 15, 30];

let quantidadeNumeros = 0;

let soma = 0;

for (let i = 0; i < valores.length; i++) {

    if (valores[i] > 10) {

        quantidadeNumeros++;
        soma += valores[i];
    }
}
console.log("Quantidade de números maiores que 10: " + quantidadeNumeros + " E a soma deles é: " + soma);


let numeros = [18, 7, 35, 12, 42, 9, 26];

let maiorNumero;

for (let i = 0; i < numeros.length; i++) {

    if (maiorNumero === undefined || numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }
}
console.log("O maior número é: " + maiorNumero); 


let numeros = [-15, -8, -32, -4, -21];

let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }

}
console.log("O maior número é: " + maiorNumero);


let numeros = [-15, -8, -32, -4, -21];

let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }

}
console.log("O maior número é: " + maiorNumero);



let numeros = [-15, -8, -32, -4, -21];

let menorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] < menorNumero) {
        menorNumero = numeros[i];
    }

}
console.log("O menor número é: " + menorNumero);


let compras = ["Arroz", "Feijão", "Macarrão"];

compras[1] = "carne";

compras.push("Leite");

compras.pop();
console.log("Lista de compras: " + compras + " A quantidade de itens é: " + compras.length); 


let jogos = ["Dark Souls", "Elden Ring", "Sekiro", "Bloodborne"];

jogos.shift();

jogos.push("Dark Souls 3");

jogos.pop();

console.log(jogos);

let ferramentas = ["VS Code", "Git", "Node.js"];

ferramentas.unshift("JavaScript");

ferramentas.pop();

ferramentas.push("GitHub");

console.log("As ferramentas são: " + ferramentas + " A quantidade de itens é: " + ferramentas.length);

let ferramentas = ["VS Code", "Git", "Node.js"];

ferramentas.splice(1, 0, "JavaScript");


let linguagens = ["JavaScript", "Python", "Java", "C#"];

linguagens.splice(2, 1, "TypeScript");

let cursos = ["HTML", "CSS", "JavaScript", "Python", "Java"];

cursos.splice(1, 1, "React");

cursos.splice(4, 1);


let tarefas = [
    "Estudar JavaScript",
    "Estudar matemática",
    "Praticar lógica",
    "Revisar conteúdo",
];

tarefas.splice(0, 0, "Estudar HTML");

tarefas.splice(3, 1, "Praticar arrays");

tarefas.splice(4, 1)

tarefas.splice(4, 0, 'Estudar CSS'); 

console.log("Lista de tarefas: " + tarefas + " A quantidade de tarefas é: " + tarefas.length); 

let tecnologias = ["HTML", "CSS", "JavaScript", "Node.js", "Git"];

let tec = tecnologias.includes("Python");

if (tec) {
    console.log("Python está na lista de tecnologias.");
} else {
    console.log("Python não está na lista de tecnologias.");
}


let linguagens = ["JavaScript", "Python", "Java", "C#"];

let php = linguagens.includes("PHP");

if (php) {
    console.log("PHP está na lista de linguagens.");
} else {
    linguagens.push("PHP");

    php = linguagens.includes("PHP");
    console.log("PHP foi adicionado à lista de linguagens.");
}
console.log("Lista de linguagens é: " + linguagens + " A quantidade de elementos é: " + linguagens.length);

let jogos = ["Dark Souls", "Elden Ring", "Sekiro", "Bloodborne"];

let posicao = jogos.indexOf("Sekiro");

if (posicao !== -1) {
    console.log("O jogo Sekiro está na posição: " + posicao);
} else {
    console.log("O jogo Sekiro não está na lista de jogos.")
}

let tecnologias = ["HTML", "CSS", "JavaScript", "Python", "Java"];

let python = tecnologias.indexOf("Python");

if (python !== -1) {

    tecnologias.splice(python, 1);
} else {
    console.log("Python não está na lista de tecnologias.");
}
console.log("A lista de tecnologias é: " + tecnologias);

let tecnologias = ["HTML", "CSS", "JavaScript", "Python"];

let nodejs = tecnologias.indexOf("Node.js");

let css = tecnologias.indexOf("CSS");

if (nodejs !== -1) {
    console.log("Node.js está na lista de tecnologias.");
} else {
    tecnologias.push("Node.js");
    console.log("Node.js foi adicionado à lista de tecnologias.");
}

if (css !== -1) {
    tecnologias.splice(css, 1, "React");
    console.log("CSS foi substituído por React na lista de tecnologias.");
}
console.log("A lista de tecnologias é: " + tecnologias + " A quantidade de elementos é: " + tecnologias.length);