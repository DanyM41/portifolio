const botaoAlternar = document.getElementById("alternarTema");
const svgDay = document.getElementById("btn-claro");
const svgNigth = document.getElementById("btn-escuro");

const iptName = document.querySelector("#input-name");
const iptEmail = document.querySelector("#input-email");
const btnEnviar = document.querySelector("#btn-enviar");

function atualizarIcone(dark) {
  svgDay.style.display = dark ? "block" : "none";
  svgNigth.style.display = dark ? "none" : "block";
}

// Função para alternar o tema
function alternarTema() {
  const body = document.body;
  const dark = body.classList.toggle("dark-theme");

  // Salva a preferência no localStorage

  localStorage.setItem("temaPreferido", dark ? "escuro" : "claro");
  atualizarIcone(dark);
}

// Adiciona um listener de evento ao botão
botaoAlternar.addEventListener("click", alternarTema);

// Aplica o tema preferido do usuário ao carregar a página
document.addEventListener("DOMContentLoaded", (event) => {
  const temaSalvo = localStorage.getItem("temaPreferido");
  if (temaSalvo === "escuro") {
    document.body.classList.add("dark-theme");
    atualizarIcones(temaSalvo);
  }
});

btnEnviar.addEventListener("click", () => {
  const nome = iptName.value.trim();
  const email = iptEmail.value.trim();

  if (nome && email.includes(`@`)) {
    alert(`Obrigado pelo contato ${nome}!`);
  } else {
    alert("Por favor preencher o email e o nome completo");
  }
});
