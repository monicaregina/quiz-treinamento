// Trava da tripulação: bloqueia comandos irreversíveis antes de rodarem.
// O Claude Code ou o Codex envia o pedido em JSON pela entrada padrão.
// Saída 2 = bloqueado (a mensagem volta pra IA). Saída 0 = segue o fluxo normal.

const { execSync } = require("child_process");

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

// git push: liberado só pra branch de trabalho. Main/master e push forçado são da pessoa.
function checarPush(comando, pasta) {
  if (!/\bgit\s+push\b/i.test(comando)) return null;
  if (/\s(--force\b|--force-with-lease\b|-f\b)/i.test(comando)) return "push forçado";
  if (/\b(main|master)\b/i.test(comando)) return "push na main";
  try {
    const atual = execSync("git branch --show-current", { cwd: pasta, encoding: "utf8" }).trim();
    if (atual === "main" || atual === "master") return "push estando na main";
  } catch {
    return "push sem conseguir confirmar a branch";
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
