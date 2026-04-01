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

function areaTriangulo() {
  let alturaTriang = Number(document.getElementById("alturaT").value);
  let baseTriang = Number(document.getElementById("baseT").value);

  let resultado = (baseTriang * alturaTriang) / 2;

  document.getElementById("resultado-triangulo").value = `${resultado}`;
}

function limparTriangulo() {
  document.getElementById("alturaT").value = "";
  document.getElementById("baseT").value = "";
  document.getElementById("resultado-triangulo").value = "";
}

function calcularIdadeMeses() {
  let idadeParaMes = Number(document.getElementById("idadeNumero").value);

  let resultado = idadeParaMes * 12;

  document.getElementById("resultadoIdadeMes").value = `${resultado}`;
}

function limparIdadeMes() {
  document.getElementById("idadeNumero").value = "";
  document.getElementById("resultadoIdadeMes").value = "";
}

function desconto() {
  let valorInserido = Number(
    document.getElementById("valorCompraPdesconto").value,
  );

  let resultado =
    valorInserido >= 100
      ? valorInserido - (valorInserido * 10) / 100
      : "Você não atingiu o valor mínimo para desconto";

  document.getElementById("resultadoDoDesconto").value = resultado.toFixed(2);
}

function limparDesconto() {
  document.getElementById("valorCompraPdesconto").value = "";
  document.getElementById("resultadoDoDesconto").value = "";
}

function anoBissexto() {
  let anoInserido = Number(document.getElementById("anoDigitado").value);

  let resultado =
    (anoInserido % 4 === 0 && anoInserido % 100 !== 0) ||
    anoInserido % 400 === 0
      ? "É bissexto"
      : "Não é bissexto";

  document.getElementById("resultadoEbissexto").value = resultado;
}

function limparBissexto() {
  document.getElementById("anoDigitado").value = "";
  document.getElementById("resultadoEbissexto").value = "";
}

function calculadora(operacao) {
  let n1 = Number(document.getElementById("primeiroNumInserido").value);

  let n2 = Number(document.getElementById("segundoNumeroInserido").value);

  let resultado = 0;

  switch (operacao) {
    case "+":
      resultado = n1 + n2;
      break;
    case "-":
      resultado = n1 - n2;
      break;
    case "*":
      resultado = n1 * n2;
      break;
    case "/":
      if (n2 === 0) {
        resultado = "Error";
        return;
      }
      resultado = n1 / n2;
      break;
  }

  document.getElementById("resultadoDoCalculo").value = resultado;
}

function limparCalculadora() {
  document.getElementById("primeiroNumInserido").value = "";
  document.getElementById("segundoNumeroInserido").value = "";
  document.getElementById("resultadoDoCalculo").value = "";
}

function parImpar() {
  let numero = Number(document.getElementById("numeroInseridoPoI").value);

  document.getElementById("resultadoParImpar").value =
    numero % 2 === 0 ? "Par" : "Ímpar";
}

function limparParImpar() {
  document.getElementById("numeroInseridoPoI").value = "";
  document.getElementById("resultadoParImpar").value = "";
}

function conversorTemperatura(t) {
  let numero = Number(document.getElementById("temperaturaInserida").value);
  let resultado = 0;
  switch (t) {
    case "Converter em °F":
      resultado = numero * 1.8 + 32;
      break;
    case "Converter em °C":
      resultado = (numero - 32) / 1.8;
      break;
  }

  document.getElementById("temperaturaConvertida").value = resultado.toFixed(2);
}

function limparTemp() {
  document.getElementById("temperaturaInserida").value = "";
  document.getElementById("temperaturaConvertida").value = "";
}

function imc() {
  let peso = Number(document.getElementById("pesoInserido").value);

  let altura = Number(document.getElementById("alturaInserida").value);

  let resultado = peso / (altura * altura);

  document.getElementById("resultadoImc").value = resultado.toFixed(2);
}

function limparImc() {
  document.getElementById("pesoInserido").value = "";
  document.getElementById("alturaInserida").value = "";
  document.getElementById("resultadoImc").value = "";
}

function posNeg() {
  let numero = Number(document.getElementById("numeroPosNeg").value);
  let resultado = numero >= 0 ? "positivo" : "negativo";

  document.getElementById("resultadoPosNeg").value = resultado;
}

function limparPosNeg() {
  document.getElementById("numeroPosNeg").value = "";
  document.getElementById("resultadoPosNeg").value = "";
}

function maiorMenor() {
  let numero1 = Number(document.getElementById("primeiroNumeroMoM").value);
  let numero2 = Number(document.getElementById("segundoNumeroMoM").value);

  resultado = "";

  if (numero1 > numero2) {
    resultado = `${numero1} é maior que ${numero2}`;
  } else if (numero2 > numero1) {
    resultado = `${numero2} é maior que ${numero1}`;
  } else {
    resultado = `${numero1} e ${numero2} são iguais`;
  }

  document.getElementById("resultadoMaiorMenor").value = resultado;
}

function limparMaiorMenor() {
  document.getElementById("primeiroNumeroMoM").value = "";
  document.getElementById("segundoNumeroMoM").value = "";
  document.getElementById("resultadoMaiorMenor").value = "";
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

document
  .getElementById("btnCalcularAreaT")
  .addEventListener("click", areaTriangulo);

document
  .getElementById("btnLimparAreaT")
  .addEventListener("click", limparTriangulo);

document
  .getElementById("btnIdadeMes")
  .addEventListener("click", calcularIdadeMeses);

document
  .getElementById("btnlimparIdadeMes")
  .addEventListener("click", limparIdadeMes);

document.getElementById("btnDesconto").addEventListener("click", desconto);

document
  .getElementById("btnLimparDesconto")
  .addEventListener("click", limparDesconto);

document
  .getElementById("btnAnoBissexto")
  .addEventListener("click", anoBissexto);

document
  .getElementById("btnLimparBissexto")
  .addEventListener("click", limparBissexto);

document
  .getElementById("btnAdicao")
  .addEventListener("click", () => calculadora("+"));

document
  .getElementById("btnSubtracao")
  .addEventListener("click", () => calculadora("-"));

document
  .getElementById("btnMultiplicacao")
  .addEventListener("click", () => calculadora("*"));

document
  .getElementById("btnDivisao")
  .addEventListener("click", () => calculadora("/"));

document
  .getElementById("btnLimparCalculo")
  .addEventListener("click", limparCalculadora);

document
  .getElementById("btnConferirParImpar")
  .addEventListener("click", parImpar);

document
  .getElementById("btnLimparParImpar")
  .addEventListener("click", limparParImpar);

document
  .getElementById("btnConverterParaFahrenheit")
  .addEventListener("click", () => conversorTemperatura("Converter em °F"));

document
  .getElementById("btnConverterParaCelsius")
  .addEventListener("click", () => conversorTemperatura("Converter em °C"));

document
  .getElementById("btnLimparTemperatura")
  .addEventListener("click", limparTemp);

document.getElementById("btnCalcularImc").addEventListener("click", imc);

document.getElementById("btnLimparImc").addEventListener("click", limparImc);

document.getElementById("btnPosNeg").addEventListener("click", posNeg);

document
  .getElementById("btnLimparPosNeg")
  .addEventListener("click", limparPosNeg);

document.getElementById("btnMaiorMenor").addEventListener("click", maiorMenor);

document
  .getElementById("btnLimparMaiorMenor")
  .addEventListener("click", limparMaiorMenor);
