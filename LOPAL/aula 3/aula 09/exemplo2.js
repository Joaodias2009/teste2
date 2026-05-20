alert(
"informe o dia da semana\n"+
"1- file mignon\n"+
"2- risoto de camarao\n"+
"3- frango a parmegiana\n"+
"4- salada caesar"
);

let opçao = prompt("digite o numero da opçao");

switch(opçao){
    case 1: 
    alert("voce escolheu file mignon");
break;
case 2:
alert("voce escolheu risoto de camarao");
break;
 case 3:
alert("voce escolheu frango a parmegiana");
break;

case 4:
alert("voce escolheu salada caesar")
break;
//caso ele nao encontre a opçao desejada ele vai para o defaut
default:
alert("opçao invalida")
}