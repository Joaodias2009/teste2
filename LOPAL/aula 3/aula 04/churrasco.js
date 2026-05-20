// prompt permite entrada de dados pelo usuario
//Number converte o valor digitado para numero
// alerte exibe uma mensagem para o usuario

let peso = Number (prompt ("digite a peso da carne:"));
const valor_carne = 45.00;

let carvao = Number (prompt ("carvao 4kg:"));
const valor_carvao = 15.00;


//(adição +, subtração -, divisão /, multiplicação * )
let valorCarne = peso * valor_carne;
let valorCarvao = carvao * valor_carvao;
let valorFinal = valorCarne + valorCarvao

alert ("o valor total do churrasco é: R$" + valorFinal);