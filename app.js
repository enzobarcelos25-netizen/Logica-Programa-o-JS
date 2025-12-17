alert('Boas vindas ao jogo do numero secreto');
let numeroMaximo = 30;
let numeroSecreto = parseInt (Math.random() *numeroMaximo);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

//enquanto o chute não for = ao numero secreto
while (chute != numeroSecreto) {
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);;

    //se o chute for maior ou igual ao numero secreto
    if (numeroSecreto == chute) {
        //parar o while
        break;
    } else {
        if (chute > numeroSecreto) {
    alert (`o numero  secreto e menor que o ${chute}`);
        }
        else {
        alert (`o numero  secreto e maior que o ${chute}`);
        }
        tentativas ++;
    }
    
}
let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

alert(`Você descobriu o numero secreto ${numeroSecreto}com ${tentativas} ${palavraTentativa}.`);


   // if(tentativas > 1) { alert 
    //} else{
    //alert(`Você descobriu o numero secreto ${numeroSecreto}com ${tentativas} tentativa`);
    //}