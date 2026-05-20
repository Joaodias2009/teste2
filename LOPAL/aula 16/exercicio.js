let litros;
let combustivel;

do{
    litros = Number(prompt("Informe a quantidade de combustivel: "));
    if(litros < 100){
        combustivel = 100 - litros
        alert("Quantidade insuficiente, faltam: " + combustivel + "litros");
    }
}while(litros < 100);

alert("Decolagem autorizada!");