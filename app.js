// === LOGIN ===
function fazerLogin() {
  const nome = document.getElementById("nomeUsuario").value.trim();
  if (!nome) return alert("Digite seu nome!");

  localStorage.setItem("usuarioAtual", nome);

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (!usuarios.find(u => u.nome === nome)) {
    usuarios.push({ nome, pontos: 0, concluidas: [] });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }

  window.location.href = "home.html";
}

function verificarLogin() {
  const user = localStorage.getItem("usuarioAtual");
  if (!user) window.location.href = "login.html";
}

// === ADMIN ===
function verificarAdmin() {
  verificarLogin();
  const user = localStorage.getItem("usuarioAtual");
  if (user !== "admin") window.location.href = "home.html";
}

function adicionarTarefa() {
  const nova = document.getElementById("novaTarefa").value.trim();
  if (!nova) return alert("Digite a tarefa!");

  let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
  tarefas.push({ descricao: nova });
  localStorage.setItem("tarefas", JSON.stringify(tarefas));

  alert("Tarefa adicionada!");
  document.getElementById("novaTarefa").value = "";
}

// === TAREFAS ===
function carregarTarefas() {
  verificarLogin();
  const user = localStorage.getItem("usuarioAtual");
  let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let usuario = usuarios.find(u => u.nome === user);

  const lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    lista.innerHTML = "<p class='text-center text-gray-500'>Nenhuma tarefa disponível.</p>";
    return;
  }

  tarefas.forEach((tarefa, i) => {
    const feita = usuario.concluidas.includes(i);
    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded-xl shadow flex justify-between items-center";
    card.innerHTML = `
      <span>${tarefa.descricao}</span>
      <button class="${feita ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'} text-white px-4 py-1 rounded" 
        onclick="marcarTarefa(${i})">
        ${feita ? 'Feita' : 'Concluir'}
      </button>
    `;
    lista.appendChild(card);
  });
}

function marcarTarefa(index) {
  const user = localStorage.getItem("usuarioAtual");
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let usuario = usuarios.find(u => u.nome === user);

  if (!usuario.concluidas.includes(index)) {
    usuario.concluidas.push(index);
    usuario.pontos++;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    carregarTarefas();
  }
}

// Importa o menu



// === RANKING ===
function mostrarRanking() {
  verificarLogin();
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios.sort((a, b) => b.pontos - a.pontos);

  const ul = document.getElementById("ranking");
  ul.innerHTML = usuarios
    .map(u => `<li class="border-b py-2">${u.nome} — ${u.pontos} pts</li>`)
    .join("");
}

// === PERFIL ===
function mostrarPerfil() {
  verificarLogin();
  const user = localStorage.getItem("usuarioAtual");
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let usuario = usuarios.find(u => u.nome === user);

  document.getElementById("nome").innerText = `👤 Nome: ${usuario.nome}`;
  document.getElementById("pontuacao").innerText = `⭐ Pontuação: ${usuario.pontos}`;
}

// === SAIR ===
function sair() {
  localStorage.removeItem("usuarioAtual");
  window.location.href = "login.html";
}
