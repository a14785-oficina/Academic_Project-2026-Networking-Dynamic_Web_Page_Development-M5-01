const formulario = document.querySelector("#formInscricao");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const idade = document.querySelector("#idade");
const tipo = document.querySelector("#tipo");
const condicoes = document.querySelector("#condicoes");
const mensagem = document.querySelector("#mensagem");
function validarNome(valor) {
    return valor.trim().length >= 3;
}
function validarEmail() {
    return email.value.trim() !== "" && email.validity.valid;
}
function validarIdade(valor) {
    const numero = Number(valor);
    return valor.trim() !== "" &&
        Number.isInteger(numero) && numero >= 18;
}
function mostrarMensagem(texto, estado) {
    mensagem.textContent = texto;
    mensagem.classList.remove("erro", "sucesso");
    mensagem.classList.add(estado);
}