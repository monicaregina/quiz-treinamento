// Trava da tripulação: bloqueia comandos irreversíveis antes de rodarem.
// O Claude Code ou o Codex envia o pedido em JSON pela entrada padrão.
// Saída 2 = bloqueado (a mensagem volta pra IA). Saída 0 = segue o fluxo normal.

const { execFileSync } = require("node:child_process");

const BLOQUEADOS = [
  { regra: /\bgit\s+merge\b/i, motivo: "git merge" },
  { regra: /\bgit\s+reset\s+--hard\b/i, motivo: "git reset --hard" },
  { regra: /\bgit\s+clean\b/i, motivo: "git clean" },
  { regra: /\bgit\s+branch\s+-D\b/, motivo: "apagar branch à força" },
  { regra: /\bgh\s+pr\s+merge\b/i, motivo: "merge de PR" },
  { regra: /\brm\s+-(\w*r\w*f|\w*f\w*r)\w*\b/i, motivo: "rm -rf" },
  { regra: /\bRemove-Item\b.*-Recurse/i, motivo: "Remove-Item -Recurse" },
  { regra: /\bvercel\b.*--prod\b/i, motivo: "deploy em produção (Vercel)" },
  { regra: /\bnpm\s+run\s+deploy\b/i, motivo: "deploy" },
  { regra: /\bsupabase\s+db\s+(push|reset)\b/i, motivo: "mudança no banco de produção (Supabase)" },
];

// Detecta o subcomando, não a opção --push de consultas como remote get-url.
function checarPush(comando, pasta) {
  const texto = comando.replace(/[\\\x60]\r?\n/g, "").replace(/['"\x60]/g, "");
  const subcomando = /\bgit(?:\.exe)?\s+(?:(?:--no-pager|--paginate|-p|-P)\s+)*(?:push\b|(?!--no-pager\b|--paginate\b|-[pP]\s)-[^\r\n]*\s+push\b)/i;
  if (!subcomando.test(texto) && !subcomando.test(texto.replace(/\\/g, ""))) return null;

  // Só passa um envio literal e isolado. Opções desconhecidas ficam bloqueadas.
  const envio = /^git[ \t]+push[ \t]+(?:(--no-follow-tags)[ \t]+)?origin[ \t]+([a-zA-Z0-9._/:-]+)$/.exec(comando.trim());
  if (!envio) return "envio fora do formato permitido";
  const [, semTags, destino] = envio;
  const git = (...args) => execFileSync("git", args, {
    cwd: pasta, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 1500,
  }).trim();

  try {
    const atual = git("branch", "--show-current");
    if (!atual || /^(main|master|HEAD|refs\/.*)$/i.test(atual)) {
      return "branch protegida ou indefinida";
    }
    const ref = "refs/heads/" + atual;
    if (destino !== atual && destino !== ref + ":" + ref) {
      return "origem e destino devem ser a branch de trabalho atual";
    }

    const url = git("remote", "get-url", "--push", "--all", "origin");
    if (!url || /[\r\n]/.test(url)) return "destino de origin ausente ou ambíguo";

    // O Git pode incluir referências adicionais por configuração.
    const chaves = git("config", "--name-only", "--list").split(/\r?\n/);
    const ativa = chave => chaves.includes(chave) &&
      git("config", "--type=bool", "--get", chave) === "true";
    if (chaves.includes("remote.origin.push")) return "regra personalizada de envio";
    if (ativa("remote.origin.mirror")) return "espelhamento automático de origin";
    if (!semTags && ativa("push.followtags")) return "envio automático de tags";

    if (destino === atual) {
      const refs = git("for-each-ref", "--format=%(refname)", ref, "refs/tags/" + atual, "refs/" + atual);
      if (refs !== ref) return "nome de branch ambíguo";
    }
  } catch {
    return "não foi possível confirmar a branch e o destino";
  }
  return null;
}

let entrada = "";
process.stdin.on("data", (parte) => (entrada += parte));
process.stdin.on("end", () => {
  let pedido;
  try {
    pedido = JSON.parse(entrada);
  } catch {
    console.error("Trava: não consegui ler o pedido. Bloqueado por segurança.");
    process.exit(2);
  }
  const comando = pedido?.tool_input?.command ?? "";
  const pasta = pedido?.cwd || process.cwd();

  const motivo = BLOQUEADOS.find((b) => b.regra.test(comando))?.motivo || checarPush(comando, pasta);
  if (motivo) {
    console.error(
      `Bloqueado pela trava: ${motivo} é ação irreversível e só a pessoa executa. ` +
        `Explique o que precisa ser feito e peça pra ela rodar.`
    );
    process.exit(2);
  }
  process.exit(0);
});
