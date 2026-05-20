let valor1=Number(prompt("informe o primeiro numero"))
let valor2=Number(prompt("informe o segundo numero"))
let operaçao=prompt("qual operaçao deseja realizar? +,-,/ ou *")
switch(operaçao){
    case "+":
        let soma=(valor1+valor2)
        alert("O valor é: R$")
        alert("O valor é: R$" + soma)
        break;

        case"-": 
        let subtraçao=(valor1-valor2);
        alert("O valor da subtração é:R$" + subtraçao)
        break;

        case"/":
        if(valor2 == 0){
            alert("Operação")
            } else{
                let divisao=(valor1/valor2);
                alert("O valor é: R$" + divisao)
                break;
            }
        case"*":
        let multiplicacao=(valor1*valor2);
        alert("O valor é: R$" + multiplicacao);

        default:
            alert("Selecione uma variavel valida")
     }