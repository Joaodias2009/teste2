alert(
"informe uma cor\n"+
"1- vermelho\n"+
"2- verde\n"+
"3- amarelo\n"
);

let opçao = Number(prompt("digite o numero da opçao"));

switch(opçao){
    case "vermelho":
    alert("voce escolheu vermelho");
break;
case "verde":
alert("voce escolheu verde");
break;
 case "amarelo": 
alert("voce escolheu amarelo");
break;
//caso ele nao encontre a opçao desejada ele vai para o defaut
default:
alert("opçao invalida")
    }
