function calcularMedia() {
  let nota1 = Number(document.getElementById("primeiranota").value);
  let nota2 = Number(document.getElementById("segundanota").value);

  let media = (nota1 + nota2) / 2;

  document.getElementById("media").value = media.toFixed(2);

  let resultado = media >= 7 ? "Aprovado" : "Reprovado";

  document.getElementById("resultado").value = resultado;
}

function limparMedia() {
  document.getElementById("primeiranota").value = "";
  document.getElementById("segundanota").value = "";
  document.getElementById("media").value = "";
  document.getElementById("resultado").value = "";
}

function maiorIdade() {
  let idadeInserida = Number(document.getElementById("maiorDeIdadeHTML").value);

  let resultado =
    idadeInserida >= 18 ? "Você é maior de idade" : "Você é menor de idade";

  document.getElementById("resultadoMaiorIdade").value = resultado;
}

function limparMaiorIdade() {
  document.getElementById("maiorDeIdadeHTML").value = "";
  document.getElementById("resultadoMaiorIdade").value = "";
}

function trocarVariavel() {
  let primeiraVar = document.getElementById("var1");
  let segundaVar = document.getElementById("var2");
  let temp = primeiraVar.value;
  primeiraVar.value = segundaVar.value;
  segundaVar.value = temp;

  document.getElementById("resultado-var").value =
    `A: ${primeiraVar.value} | B: ${segundaVar.value}`;
}

function limparVar() {
  document.getElementById("var1").value = "";
  document.getElementById("var2").value = "";
  document.getElementById("resultado-var").value = "";
}

document
  .getElementById("btnCalcularMedia")
  .addEventListener("click", calcularMedia);

document
  .getElementById("btnLimparMedia")
  .addEventListener("click", limparMedia);

document
  .getElementById("btnConferirIdade")
  .addEventListener("click", maiorIdade);

document
  .getElementById("btnLimparIdade")
  .addEventListener("click", limparMaiorIdade);

document
  .getElementById("btnTrocarVar")
  .addEventListener("click", trocarVariavel);

document.getElementById("btnLimparVar").addEventListener("click", limparVar);
