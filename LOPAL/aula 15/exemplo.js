//declara a variávele pede para o usuario digitar um valor par
let numero = parseInt(prompt("digite um nomero par"));
while(numero % 2 != 0){
    //caso seja diferente de 0 o numero é impar e pede para o usuario digitar novamente.
    numero = parseInt(prompt("O numero digitado nao é par. Digite um numero par: "));

}
//Caso seja falso, o resto da divisão seja iguala 0 o numero é par, imrpime a mensagem
alert("Você digitou um número par.")