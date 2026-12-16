# Regras do projeto · Quiz de treinamento

## Como trabalhar

1. Leia `docs/PRD.md` antes de cada tarefa. Ao iniciar uma sessão, consulte também `docs/MISSAO-01.md` se já existir.
2. Responda em português do Brasil. Explique em linguagem simples o que vai mudar, por quê e como conferir o resultado.
3. Siga a seção 5 do PRD, uma etapa por vez. Ao concluir cada etapa, mostre o que mudou, como testar e o que falta verificar.
4. Pergunte antes de decidir requisitos do produto, inclusive os pontos marcados como [A DEFINIR]. Preserve o trabalho já aprovado.
5. Não faça merge nem publique o projeto sem autorização explícita.

## Regras do quiz

6. O multiplicador abre o quiz no telão e sai com a equipe vencedora revelada.
7. Use as definições da seção 3 do PRD para multiplicador, participante, equipe, pergunta, rodada, partida, cronômetro, placar, animação de resultado e vencedor.
8. Deixe para depois os efeitos sonoros, a participação pelo celular e o ranking de vencedores.
9. Só o multiplicador opera o aplicativo. Ele cadastra e edita equipes, perguntas, alternativas e gabaritos antes da partida.
10. Cada rodada tem uma pergunta. Sorteie sem repetição nas 15 rodadas regulares e no desempate. Só as equipes empatadas na liderança continuam na disputa. Se o empate persistir após a 50ª pergunta de desempate, todas as equipes ainda empatadas na liderança compartilham a vitória.
11. Use o modo de tela estendida com duas janelas sincronizadas. Mantenha os controles no computador e apenas a apresentação no telão. Permita ao multiplicador registrar e corrigir respostas em privado até todas as equipes da rodada responderem ou os 30 segundos acabarem, o que ocorrer primeiro.
12. Durante a rodada, o telão exibe a pergunta atual e as alternativas. Oculte perguntas futuras, escolhas e gabarito. Revele as escolhas e o gabarito apenas ao encerrar a rodada.
13. Só o sistema atualiza o placar. Cada acerto vale 1 ponto. Erro ou falta de resposta vale 0. O multiplicador controla o avanço para a próxima rodada.
14. Respeite as permissões da seção 4 do PRD. Guarde apenas os dados previstos no mapa, sem cadastro individual nem histórico de resultados.
15. Se forem necessárias credenciais, mantenha chaves, senhas e tokens no arquivo `.env` do servidor, fora do código, do navegador e do Git.