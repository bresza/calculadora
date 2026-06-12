var tela = document.getElementById("display");

var btns = document.getElementsByTagName("button");

var aux = "";

function pressed(v) {
  aux = aux + v;
  tela.innerHTML = aux;
}

function clearAll() {
  aux = "";
  tela.innerHTML = "";
}

function calculate() {
  aux = eval(aux);
  tela.innerHTML = aux;
}

function backspace() {
  aux = aux.slice(0, -1);
  tela.innerHTML = aux === "" ? "0" : aux;
}

document.addEventListener("keydown", (evento) => {
  const tecla = evento.key;

  if (!isNaN(tecla) || ["+", "-", "*", "/"].includes(tecla)) {
    aux = aux + tecla;
    tela.innerHTML = aux;
  }
  if (tecla === "Enter") {
    evento.preventDefault();
    calculate();
  }
  if (tecla === "Delete") {
    evento.preventDefault();
    clearAll();
  }
  if (tecla === "Backspace") {
    evento.preventDefault();
    backspace();
  }
});

var botoes = document.getElementsByTagName("button");

for (let i = 0; i < botoes.length; i++) {
  botoes[i].addEventListener("mousedown", function () {
    botoes[i].style.backgroundImage = "linear-gradient(gray, purple)";
  });

  function voltarPadrao() {
    botoes[i].style.backgroundImage = "";
  }

  botoes[i].addEventListener("mouseup", voltarPadrao);
  botoes[i].addEventListener("mouseleave", voltarPadrao);
}
