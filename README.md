# Quiz de treinamento

Jogo de perguntas e respostas para tornar os treinamentos presenciais mais participativos. O multiplicador conduz o quiz no telão, registra as escolhas das equipes e anuncia a vencedora.

**Fase atual** — Protótipo com placar automático, desempate e resultado final. Falta validar a apresentação em projetor físico.

## Como será a partida

- As equipes discutem cada pergunta e escolhem uma das três alternativas.
- Cada rodada dura até 30 segundos e termina antes se o multiplicador registrar todas as respostas.
- Ao fim da rodada, o telão revela a resposta correta e o placar atualizado. Cada acerto vale um ponto.
- Depois de 15 rodadas, vence a equipe com mais pontos. Se houver empate na liderança, só as equipes empatadas disputam as rodadas extras. Se o empate persistir após a 50ª pergunta de desempate, todas as equipes ainda empatadas na liderança compartilham a vitória.

## Como abrir

Abra o arquivo index.html no Chrome ou Edge. Mantenha estilo.css, inicio.js, rodadas.js e a pasta assets junto dele. Use Gerenciar equipes para salvar de 2 a 4 nomes. Em Gerenciar perguntas, pesquise, filtre, edite ou crie uma questão com três alternativas diferentes e uma resposta correta. Esc fecha a janela sem salvar alterações em andamento. Use o ícone no canto superior direito para alternar a tela cheia.

## Partida com duas janelas

1. No Windows, pressione Windows + P e escolha Estender. Cadastre de 2 a 4 equipes na tela privada.
2. Clique em Iniciar partida. Permita a janela adicional se necessário. Arraste a janela Quiz • Telão para o projetor e pressione F11 nela.
3. Confira se o público vê apenas a apresentação. No painel privado, clique em Começar rodada 1.
4. Escolha uma letra por equipe. Pode corrigir enquanto houver tempo e ainda faltar uma resposta. A última resposta ou o fim dos 30 segundos revela as escolhas e o gabarito.
5. Comente o resultado e clique em Próxima rodada. Se fechar a janela pública, clique em Abrir telão. O tempo continua correndo.
6. Confira os cartões verdes de acerto, vermelhos de erro e cinza de ausência de resposta. Em caso de empate, avance pelas rodadas extras.
7. Clique em Mostrar resultado final. Voltar ao menu mantém o resultado no telão. Nova partida reinicia o placar.

## Onde ficam os dados

O arquivo assets/banco.js fornece 50 exemplos regulares e 50 de desempate. Adapte o conteúdo ao treinamento. O navegador salva os cadastros localmente neste perfil. Use o mesmo navegador e o mesmo caminho do arquivo. Mudar de perfil, mover o arquivo ou limpar os dados do navegador pode tornar as alterações indisponíveis. O ZIP contém apenas os exemplos iniciais. Mantenha o cadastro e o gabarito fora da projeção.

## Documentação

- [Requisitos do produto](docs/PRD.md) — objetivo, regras, dados, etapas de desenvolvimento e decisões pendentes.
- [Instruções para a IA](AGENTS.md) — como trabalhar no projeto e respeitar as decisões aprovadas.
- [Configuração do Claude Code](CLAUDE.md) — referência às mesmas instruções do projeto.