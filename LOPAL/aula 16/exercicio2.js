let sabor;
do {
    sabor = prompt("Informe o sabor, cola, laranja ou uva:")
    if (
        sabor !== "Cola" &&
        sabor !== "Laranja" &&
        sabor !== "Uva"    
    ){
        alert("Opção Invalida")
    }

}while(sabor !== "Cola" &&
        sabor !== "Laranja" &&
        sabor !== "Uva"    )
        alert("Pegue seu refrigerante.")
