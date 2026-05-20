alert(
"informe o dia da semana\n"+
"1- domingo\n"+
"2- segunda\n"+
"3- terça\n"
);

let opçao = Number(prompt("digite o numero da opçao"));

switch(opçao){
    case "domingo":
    alert("voce escolheu domingo");
break;
case "segunda":
alert("voce escolheu segunda");
break;
 case "terça feira": 
alert("voce escolheu terça feira");
break;
//caso ele nao encontre a opçao desejada ele vai para o defaut
default:
alert("opçao invalida")
    }
