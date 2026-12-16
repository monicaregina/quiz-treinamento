// O painel contém as respostas. A janela pública recebe apenas o que pode exibir.
const controle = el("controle");
const avancar = el("avancar");
const letras = ["A","B","C"];
let telaPublica, fila, numero, escolhas, fase, limite, relogio;
function criar(doc,tag,texto,classe="") {
  const no = doc.createElement(tag);
  no.className = classe;
  no.textContent = texto;
  return no;
}
let pontos, ativas, lideres, fim;
function sortear(tipo, quantidade) {
  const banco = perguntas.filter(q => q.tipo === tipo);
  for (let i=banco.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [banco[i], banco[j]] = [banco[j], banco[i]];
  }
  return banco.slice(0,quantidade);
}
function segundos() {
  return Math.max(0,Math.ceil((limite-Date.now())/1000));
}
function tituloRodada() {
  if(numero>=15) return "Desempate "+(numero-14);
  return numero < 0 ? "Quiz de treinamento" : "Rodada " + (numero+1) + " de 15";
}
function conectada() {
  return telaPublica && !telaPublica.closed;
}
function desenharTela() {
  if (!conectada()) return;
  const doc = telaPublica.document;
  const item = (tag,texto,classe) => criar(doc,tag,texto,classe);
  const painel = item("section","","projecao");
  if(fase==="final"){
    painel.classList.add("final");
    painel.append(item("strong","★   RESULTADO FINAL   ★","ouro"),
      item("h2",lideres.length===1?"Vitória de "+equipes[lideres[0]]+"!":"Vitória compartilhada!"),
      item("p",lideres.length===1?"Parabéns à equipe vencedora!":lideres.map(i=>equipes[i]).join(" • ")));
    const tabela=item("div","","ranking");
    equipes.map((_,i)=>i).sort((a,b)=>pontos[b]-pontos[a]).forEach(i=>{
      const linha=item("div","","faixa"+(lideres.includes(i)?" ouro":""));
      linha.append(item("span",(lideres.includes(i)?"★ ":"")+equipes[i]),item("strong",placar(i)));
      tabela.append(linha);
    });
    painel.append(tabela);
    doc.body.replaceChildren(painel);
    return;
  }
  const topo = item("div","","faixa");
  topo.append(item("strong",tituloRodada()),item("b",fase==="aberta"?segundos()+" s":numero<0?"15 rodadas":"Respostas encerradas","contador"));
  painel.append(topo);
  const q = fila[numero];
  if (!q) {
    painel.append(item("h2","Preparem suas equipes!"),item("p","30 segundos por pergunta"));
  } else {
    painel.append(item("h2",q.texto));
    q.opcoes.forEach((op,i)=>{
      const linha = item("div","","opcao");
      linha.append(item("b",letras[i]),item("span",op));
      if (fase==="fechada" && i===q.correta) {
        linha.classList.add("acerto");
        linha.append(item("strong","✓ Correta"));
      }
      painel.append(linha);
    });
  }
  const times = item("div","","nomes");
  equipes.forEach((nome,i)=>{
    const cartao=item("div","","cartao");
    cartao.append(item("strong",nome),item("span",placar(i)));
    if(numero>=15 && !ativas.includes(i)) {
      cartao.append(item("small","Fora da disputa"));
    } else if(fase==="fechada"){
      const estado=avaliar(i);
      cartao.classList.add(estado.cor);
      cartao.append(item("small",estado.texto));
    } else if(numero>=15) cartao.append(item("small","Em disputa"));
    times.append(cartao);
  });
  painel.append(times);
  doc.body.replaceChildren(painel);
}
function projetar() {
  if (conectada()) { telaPublica.focus(); return; }
  telaPublica=window.open("","_blank","popup,width=1120,height=720");
  if (!telaPublica) {
    el("instrucao").textContent="O navegador bloqueou a janela. Permita pop-ups e clique em Abrir telão.";
    return;
  }
  const doc=telaPublica.document;
  doc.title="Quiz • Telão";
  const css=doc.createElement("link");
  css.rel="stylesheet";
  css.href=new URL("estilo.css",location.href).href;
  doc.head.append(css);
  doc.body.className="publico";
  desenharTela();
  if (fase === "aberta") atualizarTempo();
  telaPublica.addEventListener("pagehide",()=>{
    if (controle.open) el("instrucao").textContent="Telão desconectado. Use Abrir telão para recuperar a projeção.";
  });
}
el("projetar").onclick=projetar;
function prepararEnsaio() {
  fila=sortear("R",15).concat(sortear("D",50));
  pontos=equipes.map(()=>0);
  ativas=equipes.map((_,i)=>i);
  lideres=ativas.slice();
  fim=false;
  el("encerrar").textContent="Sair da partida";
  numero=-1;
  fase="preparo";
  el("fase").textContent="Preparar partida";
  el("pergunta").textContent=equipes.join("  •  ");
  delete el("tempo").dataset.faixa;
  el("tempo").textContent="";
  el("alternativas").replaceChildren();
  el("respostas").replaceChildren();
  el("instrucao").textContent="Arraste a janela pública para o projetor em modo Estender e pressione F11 nela. Confirme que os controles estão só no computador. Cada acerto vale 1 ponto.";
  avancar.textContent="Começar rodada 1";
  avancar.disabled=false;
  if(!controle.open) controle.showModal();
  desenharTela();
  projetar();
}
function mostrarControles() {
  const q=fila[numero];
  el("alternativas").replaceChildren(...q.opcoes.map((s,i)=>criar(document,"div",letras[i]+" · "+s)));
  el("respostas").replaceChildren(...ativas.map(i=>{
    const nome=equipes[i];
    const linha=criar(document,"div","","equipe");
    linha.append(criar(document,"strong",nome+" · "+placar(i)));
    letras.forEach((l,j)=>{
      const botao=criar(document,"button",l);
      botao.setAttribute("aria-label",nome+" — "+l);
      botao.setAttribute("aria-pressed","false");
      botao.onclick=()=>{
        if(fase!=="aberta") return;
        if(!segundos()) { fecharRodada(); return; }
        escolhas[i]=j;
        linha.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===botao)));
        if(ativas.every(k=>escolhas[k]!==null)) fecharRodada();
      };
      linha.append(botao);
    });
    return linha;
  }));
}
// As duas janelas usam a mesma faixa de tempo.
function exibirTempo(elemento, s) {
  elemento.textContent = s + " s";
  elemento.dataset.faixa = s > 15 ? "normal" : s > 5 ? "atencao" : "urgente";
}
function atualizarTempo() {
  const s=segundos();
  if(!s) { fecharRodada(); return; }
  exibirTempo(el("tempo"), s);
  if(conectada()){
    const contador=telaPublica.document.querySelector(".contador");
    if(contador) exibirTempo(contador, s);
  }
}
function placar(i){
  return pontos[i]+(pontos[i]===1?" ponto":" pontos");
}
function avaliar(i){
  const valor=escolhas[i];
  if(valor===null) return {cor:"ausente",texto:"Sem resposta"};
  return valor===fila[numero].correta
    ? {cor:"certa",texto:letras[valor]+" · ✓ Acertou"}
    : {cor:"errada",texto:letras[valor]+" · ✕ Errou"};
}
function fecharRodada(){
  if(fase!=="aberta")return;
  clearInterval(relogio);
  fase="fechada";
  delete el("tempo").dataset.faixa;
  el("tempo").textContent="Encerrada";
  // Cada equipe ativa recebe no máximo um ponto por rodada.
  document.querySelectorAll("#respostas .equipe").forEach((linha,pos)=>{
    const i=ativas[pos], resultado=avaliar(i);
    if(resultado.cor==="certa") pontos[i]++;
    linha.querySelector("strong").textContent=equipes[i]+" · "+placar(i);
    linha.querySelectorAll("button").forEach(b=>b.disabled=true);
    linha.classList.add(resultado.cor);
    if(escolhas[i]===null) linha.querySelector("strong").textContent+=" · Sem resposta";
  });
  const maior=Math.max(...ativas.map(i=>pontos[i]));
  lideres=ativas.filter(i=>pontos[i]===maior);
  fim=numero>=14 && (lideres.length===1 || numero===fila.length-1);
  el("instrucao").textContent="Resposta correta: "+letras[fila[numero].correta]+". "+
    (fim?"Revele o resultado quando quiser.":numero>=14?"Empate entre "+lideres.map(i=>equipes[i]).join(", ")+".":"Comente o resultado antes de avançar.");
  avancar.textContent=fim?"Mostrar resultado final":numero>=14?"Iniciar desempate "+(numero-13):"Próxima rodada";
  avancar.disabled=false;
  el("encerrar").textContent=fim?"Ver resultado":"Sair da partida";
  desenharTela();
}
function mostrarFinal(){
  fase="final";
  el("fase").textContent="Resultado final";
  delete el("tempo").dataset.faixa;
  el("tempo").textContent="";
  el("pergunta").textContent=(lideres.length===1?"Vitória de ":"Vitória compartilhada por ")+lideres.map(i=>equipes[i]).join(" • ");
  el("alternativas").replaceChildren();
  el("respostas").replaceChildren(...equipes.map((nome,i)=>criar(document,"div",nome+" — "+placar(i),"placarFinal")));
  el("instrucao").textContent="O resultado continuará no telão ao voltar ao menu. Uma nova partida reinicia o placar.";
  el("encerrar").textContent="Voltar ao menu";
  avancar.textContent="Nova partida";
  desenharTela();
}
avancar.onclick=()=>{
  if(fase==="aberta")return;
  if(fase==="final"){prepararEnsaio();return;}
  if(!conectada()){projetar();el("instrucao").textContent="Confira a janela do telão antes de avançar. Se necessário, permita pop-ups.";return;}
  if(fim){mostrarFinal();return;}
  if(numero>=14) ativas=lideres.slice();
  numero++;
  escolhas=equipes.map(()=>null);
  fase="aberta";
  el("fase").textContent=tituloRodada();
  el("pergunta").textContent=fila[numero].texto;
  el("instrucao").textContent="Para corrigir, escolha outra letra. A última equipe a responder encerra a rodada.";
  avancar.disabled=true;
  avancar.textContent="Aguardando respostas";
  mostrarControles();
  limite=Date.now()+30000;
  desenharTela();
  atualizarTempo();
  relogio=setInterval(atualizarTempo,200);
};
function sair(){
  if(fase==="final"){controle.close();return;}
  if(fim){mostrarFinal();return;}
  if(numero<0 || confirm("Encerrar a partida em andamento e voltar ao menu?")) controle.close();
}
el("encerrar").onclick=sair;
controle.oncancel=e=>{e.preventDefault();sair()};
controle.onclose=()=>{
  clearInterval(relogio);
  if(fase==="final") return;
  fase="inativa";
  if(conectada()) telaPublica.close();
};

