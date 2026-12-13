// JavaScript source code

let linguagens = ["JavaScript", "Python", "C#", "PHP", "TypeScript"];

console.log(linguagens.includes("Python"));

console.log(linguagens.indexOf("PHP"));

console.log(linguagens.includes("Java"));

console.log(linguagens.indexOf("Java"));


let alunos = ["Carlos", "Mariana", "Roberto", "Ana", "Pedro"];

console.log(alunos.includes("Roberto"));

console.log(alunos.indexOf("Ana"));

console.log(alunos.includes("João"));

let pedroExiste = false;

if (alunos.includes("Pedro") === true) {
    pedroExiste = true;
    let posicaoPedro = 0;
    console.log("Pedro existe? " + pedroExiste);
    console.log(alunos.indexOf("Pedro"));
    posicaoPedro += alunos.indexOf("Pedro");
    alunos.splice(posicaoPedro, 1);
} else {
    console.log("Pedro não existe na lista.");
}
console.log(alunos);


let posicaoPedro = alunos.indexOf("Pedro");

if (posicaoPedro !== -1) {
    console.log("Pedro está na lista!");
    alunos.splice(posicaoPedro, 1);
} else {
    console.log("Pedro não está na lista.");
}
console.log(alunos);