
let nome = prompt ("Digite seu nome para marcar sua presença: ");
alert ("Seja bem vindo: " + nome + " ao meu site de jogos!");



function trocarCor(){

    let cor = document.body;

    if (cor.style.backgroundColor =  "#49262a" ) {
        cor.style.backgroundColor = "#87e21fff"
    }
}

function trocarFonte(){

    let original = document.body;
    if (original.style.backgroundColor = "#87e21fff") {
        original.style.backgroundColor = "#49262a"
    }
        
 }