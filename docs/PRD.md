# PRD — Quiz de treinamento

> **PRD = Documento de Requisitos do Produto.** Aqui registramos as decisões sobre o aplicativo antes de escrever o código.
> A IA deve consultar este arquivo antes de cada tarefa e marcar como **[A DEFINIR]** o que ainda não foi decidido.

---

## 1. Ficha do app

**Frase da tarefa principal**

O **multiplicador** abre o quiz no telão e sai com a **equipe vencedora revelada**.

| Campo | Resposta |
|---|---|
| Nome | Quiz de treinamento |
| Estágio | Ideia inicial |
| Problema | Os treinamentos presenciais podem ser pouco atraentes, interativos e lúdicos, o que reduz o engajamento e a participação dos colaboradores. |
| Quem usa | O multiplicador conduz e controla o aplicativo. Os participantes, organizados em equipes, acompanham o jogo pelo telão. |
| Tarefa principal | O multiplicador abre o quiz no telão e sai com a equipe vencedora revelada. |
| Deu certo quando | O multiplicador consegue apresentar o quiz sozinho, do começo ao fim, sem precisar de suporte técnico. |

---

## 2. O que fica pra depois

### Entra agora

| Funcionalidade | Por que entra nesta versão |
|---|---|
| Cadastro de perguntas | Permite adaptar o quiz ao conteúdo do treinamento. |
| Cadastro de equipes | Identifica os grupos participantes. |
| Cronômetro | Organiza o tempo das respostas e mantém o ritmo da partida. |
| Placar automático | Evita erros de cálculo e ajuda a identificar a equipe vencedora. |
| Animações de acerto e erro | Tornam o jogo mais lúdico e incentivam a participação. |

### Fica para depois

As funcionalidades abaixo estão fora do escopo desta versão.

| Funcionalidade | Por que fica para depois |
|---|---|
| Efeitos sonoros | O quiz pode funcionar sem áudio na primeira versão. |
| Participação pelo celular | Exige comunicação entre dispositivos e aumenta a complexidade técnica. |
| Ranking de vencedores | Exige armazenar e consultar resultados de partidas anteriores. |

---

## 3. Dicionário do app

| Termo | Significado neste aplicativo |
|---|---|
| Multiplicador | Pessoa que conduz o treinamento, cadastra perguntas e equipes, controla a partida e registra as respostas. |
| Participante | Pessoa que integra uma equipe, acompanha as perguntas pelo telão e discute as respostas com a equipe, sem operar o aplicativo. |
| Equipe | Grupo com nome próprio que escolhe as respostas em conjunto e acumula pontos coletivamente. Cada partida permite de 2 a 4 equipes. Não há cadastro individual dos integrantes. |
| Pergunta | Questão cadastrada pelo multiplicador e apresentada no telão, com um enunciado e três alternativas (A, B e C), das quais apenas uma é correta. |
| Rodada | Uma pergunta apresentada às equipes. Ao final, o placar exibe a pontuação acumulada de cada equipe. |
| Partida | Conjunto de 15 rodadas regulares, com perguntas sorteadas aleatoriamente e sem repetição. Em caso de empate, há rodadas extras até que uma equipe vença ou a reserva se esgote. |
| Cronômetro | Contagem regressiva de 30 segundos exibida no telão a cada rodada. Termina quando o multiplicador registra as respostas de todas as equipes da rodada ou quando o tempo se esgota, o que ocorrer primeiro. |
| Placar | Painel no telão com a pontuação acumulada de cada equipe, atualizado automaticamente ao final de cada rodada. Cada acerto vale 1 ponto. Erro ou ausência de resposta dentro do prazo vale 0 ponto. |
| Animação de resultado | Efeito visual que revela no telão, ao final da rodada, a alternativa correta e quais equipes acertaram, erraram ou não responderam a tempo. Ao final da partida, uma animação comemora a vitória. |
| Vencedor | Equipe com maior pontuação após as 15 rodadas. Em caso de empate na liderança, somente as equipes empatadas disputam rodadas extras até haver uma líder isolada ou acabar a reserva. Se o empate persistir após a 50ª pergunta de desempate, todas as equipes ainda empatadas na liderança compartilham a vitória. O telão anuncia todas as vencedoras com uma animação comemorativa. |

---

## 4. Mapa de dados

“Todos” inclui o multiplicador e os participantes diante do telão. O cadastro é reservado ao multiplicador. O jogo não exige dados pessoais dos participantes.

| Dado | Quem cria | Quem vê | Quem edita | Sensível? |
|---|---|---|---|---|
| Nome das equipes | Multiplicador | Todos | Multiplicador antes da partida | Não |
| Enunciado das perguntas | Multiplicador | Multiplicador no cadastro e todos na respectiva rodada | Multiplicador antes da partida | Não |
| Alternativas | Multiplicador | Multiplicador no cadastro e todos na respectiva rodada, sem destaque da correta | Multiplicador antes da partida | Não |
| Gabarito | Multiplicador | Multiplicador no cadastro e todos após o encerramento da rodada | Multiplicador antes da partida | Não |
| Respostas das equipes | Multiplicador | Multiplicador durante o registro e todos após o encerramento da rodada | Multiplicador enquanto a rodada estiver aberta | Não |
| Placar | Sistema | Todos | Sistema ao fim de cada rodada, sem ajuste manual | Não |
| Cronômetro | Sistema | Todos | Sistema, sem pausa ou ajuste manual | Não |
| Rodada atual | Sistema | Todos | Sistema quando o multiplicador avança | Não |
| Perguntas já sorteadas | Sistema | Somente o sistema | Sistema | Não |
| Equipes em desempate | Sistema | Todos | Sistema após cada rodada extra | Não |
| Resultado final | Sistema | Todos | Ninguém | Não |

### Regras de uso

- O banco inicial contém 100 perguntas em dois grupos separados. O multiplicador indica o grupo no cadastro. Nas 15 rodadas regulares, o sistema sorteia apenas entre as 50 perguntas regulares. Nas rodadas extras, sorteia uma por vez entre as 50 perguntas exclusivas de desempate. Nenhuma pergunta se repete na mesma partida.

- O multiplicador pode corrigir as respostas até o encerramento da rodada. Depois, o sistema bloqueia as alterações e revela as escolhas e o gabarito. O telão não antecipa perguntas futuras.
- O multiplicador pode comentar o resultado antes de selecionar “Próxima rodada”. O indicador vai de “Rodada 1 de 15” até “Rodada 15 de 15” e depois, se necessário, “Desempate 1”, “Desempate 2” e assim por diante.
- Só continuam no desempate as equipes empatadas na liderança. Se todas acertarem ou todas ficarem sem pontuar, as mesmas equipes continuam enquanto houver perguntas extras. Nenhuma pergunta se repete, inclusive no desempate.
- O telão exibe quem venceu e a pontuação final de todas as equipes até o início da próxima partida. Nesse momento, o sistema zera o placar e libera todas as perguntas para novo sorteio. Não guarda histórico de resultados.

### Verificação no telão

Usar o modo de tela estendida com duas janelas sincronizadas. O multiplicador mantém os controles, o cadastro e o registro de respostas no computador. Apenas a apresentação pública fica no telão. Para testar, registrar e corrigir a primeira resposta com a rodada aberta. Conferir no projetor que nenhuma escolha ou gabarito aparece antes do encerramento e que o resultado final da rodada usa a resposta corrigida.

---

## 5. Plano de implementação em etapas

1. **Tela inicial e identidade visual.** Criar o cenário, definir cores, fontes e botões e montar o menu principal com modo de tela cheia. Testar a navegação no navegador e conferir a legibilidade no telão.
2. **Cadastro de perguntas e equipes.** Permitir ao multiplicador cadastrar, editar e excluir perguntas com três alternativas e uma única resposta correta, além de cadastrar os nomes das equipes. Testar o cadastro, a correção de informações e a rejeição de dados inválidos. Verificar se a partida pode começar com 2, 3 ou 4 equipes e se o sistema impede o início com menos de 2 ou mais de 4.
3. **Funcionamento das rodadas.** Sortear perguntas sem repetição, exibir enunciado e alternativas, iniciar o cronômetro de 30 segundos e permitir o registro e a correção das respostas durante a rodada. Dar ao multiplicador o controle do avanço das 15 rodadas. Verificar que as 15 perguntas sorteadas são regulares e distintas e que o desempate usa apenas a reserva, sem repetições. Testar o encerramento antecipado após todas as respostas e o fim do prazo.
4. **Pontuação e animações.** Conferir as respostas, revelar o gabarito, mostrar as animações de acerto e erro e atualizar o placar automaticamente. Testar acerto (1 ponto), erro e ausência de resposta (0 ponto), conferindo a soma de cada equipe.
5. **Encerramento e desempate.** Identificar quem venceu, realizar rodadas extras quando necessário, exibir a comemoração e o placar final e permitir uma nova partida. Testar vitória direta, empate entre duas equipes e empate entre três ou mais. Testar a 50ª pergunta extra tanto com vitória isolada quanto com vitória compartilhada, sem iniciar uma 51ª rodada extra. Conferir se o reinício zera o placar e libera todas as perguntas.
6. **Segurança, testes e validação.** Conferir as permissões da seção 4, inclusive se o telão oculta as respostas e o gabarito enquanto a rodada está aberta. Simular um treinamento presencial completo, corrigir falhas e validar com a pessoa responsável pelo projeto.

---

## Pontos [A DEFINIR]

As quatro decisões foram tomadas. A validação com o projetor faz parte dos testes do protótipo.
