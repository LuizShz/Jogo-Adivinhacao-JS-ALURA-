let numeroSecreto = NumeroAleatorio();
tentativas= 10;
console.log(numeroSecreto);
function Adiantamento(tag,texto) {
    let Adiantamento = document.querySelector(tag);
    Adiantamento.innerHTML= texto;
}

comecoDeJogo();
function comecoDeJogo (){
    Adiantamento('h1',' Jogo do Numero secreto pt2');
    Adiantamento('p','Digite um numero de 1 a 100, Voce tem 10 tentativas');
}

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto){
        Adiantamento('h1','VOCE ACERTOU!' );
        let palavraTentativa = tentativas > 1 ? ' tentativas restantes ' : ' tentativa restante';
        let mensagemTentativa = 'Voce acertou com ' + tentativas + palavraTentativa;
        Adiantamento('p',mensagemTentativa);
        document.getElementById("reiniciar").removeAttribute('disabled');
        document.getElementById("chute").setAttribute('disabled',true);
        return;
        
    }

    tentativas--;

    let palavraTentativa = tentativas > 1 ? ' tentativas restantes ' : ' tentativa restante';
    let mensagemTentativas = 'Voce tem ' + tentativas + palavraTentativa;

    if (chute > numeroSecreto){
        Adiantamento('p','Seu chute é maior que o numero secreto, ' + mensagemTentativas);
        limparChute();
    } else if (chute < numeroSecreto){
        Adiantamento('p','Seu chute é menor que o numero secreto, ' + mensagemTentativas);
        limparChute();
    }

    if (tentativas <= 0){
        Adiantamento('h1','Voce Perdeu!');
        Adiantamento('p','O numero de Tentativas chegou a 0');
        limparChute();
        document.getElementById('reiniciar').removeAttribute('disabled');
        return;
    }
}

function NumeroAleatorio (){
    return Math.floor(Math.random()*101);
    
}

function limparChute (){
    chute= document.querySelector('input');
    chute.value ='';

}

function reiniciarJogo(){
    comecoDeJogo();
    numeroSecreto= NumeroAleatorio();
    limparChute();
    tentativas = 10
    document.getElementById("reiniciar").setAttribute('disabled',true);
    document.getElementById("chute").removeAttribute('disabled');
}