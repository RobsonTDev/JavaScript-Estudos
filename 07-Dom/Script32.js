// JavaScript source code

const media = (a, b, c) => (a + b + c) / 3;

const situacao = function () {
    let notaFinal = media(8, 6, 5);

    if (notaFinal >= 7) {
        console.log(`Aluno aprovado! Nota final ${notaFinal.toFixed(2)}`);
    } else if (notaFinal >= 5) {
        console.log(`O aluno está de recuperação, sua nota é: ${notaFinal.toFixed(2)}`);
    } else {
        console.log(`O Aluno está reprovado. nota final ${notaFinal.toFixed(2)}`);
    }
}

situacao();