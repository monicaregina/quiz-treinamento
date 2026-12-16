const modal = document.querySelector("dialog");
function mostrar(titulo, descricao) {
  document.querySelector("#titulo").textContent = titulo;
  document.querySelector("#descricao").textContent = descricao;
  modal.showModal();
}
const tela = document.querySelector("#tela");
tela.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    mostrar("Tela cheia", "Use F11 para alternar o modo de tela cheia no computador.");
  }
};
document.onfullscreenchange = () => {
  tela.title = document.fullscreenElement ? "Sair da tela cheia" : "Tela cheia";
  tela.setAttribute("aria-label", tela.title);
};

const el = id => document.getElementById(id);
const [iniciar, abrirTimes, abrirBanco] = document.querySelectorAll("nav button");
const campos = form => [...el(form).querySelectorAll("input")];
const limpar = valor => valor.trim().replace(/\s+/g, " ");
const chave = valor => limpar(valor).toLocaleLowerCase("pt-BR");
const aviso = el("aviso");
let temporizador;
function informar(msg) {
  aviso.textContent = msg;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.textContent = "", 3200);
}
document.querySelectorAll(".voltar").forEach(b => b.onclick = () => b.closest("dialog").close());

// Os dados de cada computador ficam no navegador, separados por cadastro.
const prefixo = "quizTreinamento.v1.";
function carregar(nome, inicial) {
  try {
    const salvo = localStorage.getItem(prefixo + nome);
    if (salvo === null) return inicial;
    const dados = JSON.parse(salvo);
    if (!Array.isArray(dados)) throw Error();
    return dados;
  } catch {
    mostrar("Dados indisponíveis", "Verifique o armazenamento local do navegador antes de continuar.");
    return inicial;
  }
}
function salvar(nome, dados, erro) {
  try {
    localStorage.setItem(prefixo + nome, JSON.stringify(dados));
    return true;
  } catch {
    erro.textContent = "Não foi possível salvar. Confira se o navegador permite armazenamento local.";
    return false;
  }
}
let equipes = carregar("equipes", []);
let perguntas = carregar("perguntas", bancoInicial);
const erroEquipe = el("times").querySelector("[role=alert]");
abrirTimes.onclick = () => {
  campos("times").forEach((campo,i) => campo.value = equipes[i] || "");
  erroEquipe.textContent = "";
  el("equipes").showModal();
};
el("times").onsubmit = evento => {
  evento.preventDefault();
  const nomes = campos("times").map(c => limpar(c.value)).filter(Boolean);
  if (nomes.length < 2 || nomes.length > 4) return erroEquipe.textContent = "Informe de 2 a 4 equipes.";
  if (new Set(nomes.map(chave)).size !== nomes.length) return erroEquipe.textContent = "Cada equipe precisa de um nome diferente.";
  if (!salvar("equipes", nomes, erroEquipe)) return;
  equipes = nomes;
  el("equipes").close();
  informar(nomes.length + " equipes salvas.");
};

// A lista usa texto simples para que o enunciado nunca seja interpretado como HTML.
const regulares = () => perguntas.filter(p => p.tipo === "R").length;
function listar(mensagem = "") {
  const lista = el("lista");
  lista.replaceChildren();
  const filtro = el("grupo").value;
  const termo = chave(el("busca").value);
  perguntas.forEach((p,i) => {
    if ((filtro && p.tipo !== filtro) || !chave(p.texto).includes(termo)) return;
    const linha = document.createElement("div");
    linha.className = "linha";
    const dados = document.createElement("div");
    const categoria = document.createElement("small");
    categoria.textContent = p.tipo === "R" ? "Regular" : "Desempate";
    if (p.tipo === "D") categoria.className = "extra";
    dados.append(categoria,p.texto);
    linha.append(dados);
    for (const [nome,acao] of [["Editar", editar],["Excluir", excluir]]) {
      const botao = document.createElement("button");
      botao.textContent = nome;
      botao.onclick = () => acao(i);
      linha.append(botao);
    }
    lista.append(linha);
  });
  const quantidade = lista.childElementCount;
  el("total").textContent = mensagem + regulares() + " regulares · " + (perguntas.length-regulares()) + " de desempate · " + quantidade + " na lista";
  if (!quantidade) lista.textContent = "Nenhuma pergunta encontrada.";
}
function reiniciarLista() {
  el("busca").value = el("grupo").value = "";
  el("lista").scrollTop = 0;
}
abrirBanco.onclick = () => {
  reiniciarLista();
  listar();
  el("banco").showModal();
};
el("busca").oninput = el("grupo").onchange = () => { listar(); el("lista").scrollTop = 0; };
el("nova").onclick = () => editar(-1);
const erroPergunta = el("questao").querySelector("[role=alert]");
let indice;
function editar(i) {
  indice = i;
  const p = perguntas[i];
  el("tq").textContent = p ? "Editar pergunta" : "Nova pergunta";
  el("tipo").value = p?.tipo || el("grupo").value || "R";
  el("texto").value = p?.texto || "";
  campos("questao").forEach((c,j) => c.value = p?.opcoes[j] || "");
  el("gabarito").value = p?.correta ?? "";
  erroPergunta.textContent = "";
  el("editor").showModal();
  el("texto").focus();
}
el("questao").onsubmit = evento => {
  evento.preventDefault();
  const texto = limpar(el("texto").value);
  const opcoes = campos("questao").map(c => limpar(c.value));
  const correta = Number(el("gabarito").value);
  const tipo = el("tipo").value;
  if (!texto || opcoes.some(o => !o)) return erroPergunta.textContent = "Preencha o enunciado e as três opções.";
  if (new Set(opcoes.map(chave)).size !== 3) return erroPergunta.textContent = "Use três alternativas diferentes.";
  if (perguntas.some((p,i) => i !== indice && chave(p.texto) === chave(texto))) return erroPergunta.textContent = "Este enunciado já está no banco.";
  const novas = perguntas.slice();
  const item = {texto,opcoes,correta,tipo};
  if (indice === -1) novas.unshift(item);
  else novas[indice] = item;
  if (!salvar("perguntas",novas,erroPergunta)) return;
  perguntas = novas;
  el("editor").close();
  reiniciarLista();
  listar("Pergunta salva. ");
}
function excluir(i) {
  const caixa = el("exclusao");
  caixa.querySelector("p").textContent = perguntas[i].texto;
  el("excluir").onclick = () => {
    const novas = perguntas.filter((p,j) => j !== i);
    if (!salvar("perguntas",novas,caixa.querySelector("p"))) return;
    perguntas = novas;
    caixa.close();
    listar("Pergunta excluída. ");
  };
  caixa.showModal();
}
iniciar.onclick = () => {
  if (equipes.length < 2 || equipes.length > 4) return mostrar("Cadastre as equipes", "Abra Gerenciar equipes e salve de 2 a 4 nomes.");
  if (regulares() < 15) return mostrar("Perguntas insuficientes", "Cadastre pelo menos 15 perguntas regulares.");
  prepararEnsaio();
};

