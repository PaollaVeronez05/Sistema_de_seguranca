/* ── LOGIN ── */
let tentativas = 3;
let acessoLiberado = false;

const usuarios = [
  { login: "Radael",   senha: "senha123" },
  { login: "Rafaela",  senha: "abc456" },
  { login: "Paolla",   senha: "pass789" },
  { login: "Brecci",   senha: "senha1011" },
  { login: "Zanetti",  senha: "senha1213" },
  { login: "Stefanny", senha: "senha1415" },
  { login: "Felipe",   senha: "senha1617" },
  { login: "Raul",     senha: "senha1819" },
  { login: "Elisa",    senha: "senha2021" },
  { login: "admin",    senha: "cyber123" }
];

/* ── FUNÇÃO DE LOGIN ── */
function tentarLogin() {
  const loginDigitado = document.getElementById("inputLogin").value;
  const senhaDigitada = document.getElementById("inputSenha").value;

  const encontrado = usuarios.find(
    (u) => u.login === loginDigitado && u.senha === senhaDigitada
  );

  const msgArea = document.getElementById("msgArea");
  const livesLabel = document.getElementById("livesLabel");

  if (encontrado) {
    acessoLiberado = true;
  } else {
    tentativas--;

    msgArea.classList.remove("msg-hidden");
    msgArea.textContent =
      "> Login ou senha incorretos! Tentativas restantes: " + tentativas;

    livesLabel.textContent = tentativas + " tentativas";

    atualizarPontos();
  }

  if (acessoLiberado) {
    mostrarResultado(true);
  } else if (tentativas === 0) {
    mostrarResultado(false);
  }
}

/* ── ATUALIZA OS PONTOS (bolinhas) ── */
function atualizarPontos() {
  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById("dot" + i);
    if (i > tentativas) {
      dot.style.opacity = "0.2";
    }
  }
}

/* ── MOSTRA TELA FINAL ── */
function mostrarResultado(sucesso) {
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";

  const icon = document.getElementById("resultIcon");
  const title = document.getElementById("resultTitle");
  const sub = document.getElementById("resultSub");

  if (sucesso) {
    title.textContent = "ACESSO LIBERADO";
    sub.textContent = "Bem-vindo ao sistema.";
  } else {
    title.textContent = " BLOQUEADO";
    sub.textContent = "Procure suporte.";
  }
}

/* ── RESET ── */
function resetar() {
  location.reload();
}