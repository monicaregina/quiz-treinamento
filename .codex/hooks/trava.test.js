// Execute com node --test .codex/hooks/trava.test.js
// Os comandos avaliados são apenas texto enviado ao hook pela entrada padrão.
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync, spawnSync } = require("node:child_process");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join, resolve } = require("node:path");

const pasta = mkdtempSync(join(tmpdir(), "trava-teste-"));
after(() => rmSync(pasta, { recursive: true, force: true }));
const hook = join(__dirname, "trava.js");
const env = { ...process.env, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: join(pasta, "vazio") };
for (const chave of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "GIT_COMMON_DIR"]) delete env[chave];
const git = (...args) => execFileSync("git", args, { cwd: pasta, env, stdio: "pipe" });
git("clone", "--local", "--no-hardlinks", "--no-checkout", resolve(__dirname, "../.."), ".");
git("switch", "-c", "teste-trava");

function conferir(entrada, esperado) {
  const resultado = spawnSync(process.execPath, [hook], {
    input: entrada, encoding: "utf8", cwd: pasta, env, timeout: 10000,
  });
  assert.equal(resultado.status, esperado, entrada + " " + resultado.stderr);
  if (esperado === 2) assert.match(resultado.stderr, /[Bb]loqueado/);
}
function simular(command, esperado, cwd = pasta) {
  conferir(JSON.stringify({ cwd, tool_input: { command } }), esperado);
}

const consulta = "git remote get-url --push --all origin";
const normal = "git push origin teste-trava";
const semTags = "git push --no-follow-tags origin teste-trava";
const ref = "refs/heads/teste-trava";
const completo = "git push --no-follow-tags origin " + ref + ":" + ref;

for (const comando of [
  consulta, "git status --short --branch", "git log -1", "git diff --check",
  "git branch --show-current", "git config --get push.default", "git remote -v",
  "git log --grep=push", "git --no-pager log --grep push",
  "git show HEAD:ola.html", normal, semTags, completo,
]) test("permite " + comando, () => simular(comando, 0));

for (const comando of [
  "git push", "git push origin", "git push origin main", "git push origin master",
  "git push origin outra", "git push outro teste-trava", normal + " outra",
  normal + ":main", normal + ":outra", "git push origin :main",
  "git push origin +teste-trava", "git push origin " + ref + ":refs/heads/main",
  "git push origin HEAD", "git push origin $branch", "git push origin refs/heads/*:refs/heads/*",
  "git -C . push origin main", "git -c push.default=matching push", "git.exe push origin main",
  '"C:\\Program Files\\Git\\cmd\\git.exe" push origin main', "git --no-pager push origin main",
  consulta + " ; git push origin main", normal + " && git status", "git status\n" + normal,
  ...["--all", "--mirror", "--tags", "--force", "--force-with-lease", "-f", "--delete",
    "--follow-tags", "--prune"].map(opcao => "git push " + opcao + " origin teste-trava"),
  "git merge teste", "git reset --hard", "git clean -fd", "git branch -D teste",
  "gh pr merge 2", "rm -rf exemplo", "Remove-Item exemplo -Recurse",
  "vercel --prod", "npm run deploy", "supabase db push", "supabase db reset",
]) test("bloqueia " + comando, () => simular(comando, 2));

test("entrada inválida e diretório ausente", () => {
  conferir("{", 2);
  simular(normal, 2, join(pasta, "ausente"));
});

for (const [chave, valor, esperado] of [
  ["remote.origin.push", "teste-trava:main", 2],
  ["remote.origin.mirror", "true", 2], ["remote.origin.mirror", "false", 0],
  ["push.followTags", "true", 2], ["push.followTags", "false", 0],
]) test(chave + "=" + valor, () => {
  git("config", "--local", chave, valor);
  try {
    simular(normal, esperado);
    if (chave === "push.followTags") simular(semTags, 0);
  } finally {
    git("config", "--local", "--unset-all", chave);
  }
});

test("duas URLs de envio", () => {
  git("config", "--add", "remote.origin.pushurl", "um");
  git("config", "--add", "remote.origin.pushurl", "dois");
  try { simular(normal, 2); }
  finally { git("config", "--unset-all", "remote.origin.pushurl"); }
});

test("tag com o nome da branch exige referência completa", () => {
  git("tag", "teste-trava");
  simular(normal, 2);
  simular(completo, 0);
});

test("branches protegidas e HEAD destacado", () => {
  for (const nome of ["main", "master"]) {
    git("switch", "-C", nome);
    simular("git push origin " + nome, 2);
  }
  git("switch", "--detach");
  simular(normal, 2);
});
