function verificarAluno() {
    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;

    let mensagem = "";

    if (idade < 18) {
        mensagem = nome + " é menor de idade.";
    } else {
        mensagem = nome + " é maior de idade.";
    }

    document.getElementById("resultado").innerText = mensagem;
}