# Quiz de treinamento — Quem vê e quem controla os dados

O multiplicador opera o quiz. Os participantes discutem as respostas e acompanham o telão. As setas mostram como as informações chegam a cada público.

```mermaid
flowchart TD
    M["Multiplicador"] -->|Antes da partida| C["Cadastra e edita equipes, enunciados, alternativas e gabaritos"]
    M -->|Rodada aberta| R["Computador do multiplicador<br/>Registro e correção em privado"]
    C --> S["Sistema do quiz"]
    R --> S
    S --> I["Só o sistema consulta a lista de perguntas já sorteadas"]
    S --> A["Rodada aberta<br/>Equipes, rodada atual, pergunta, alternativas, cronômetro e placar"]
    S --> B["Rodada encerrada<br/>Respostas, gabarito e placar atualizado"]
    S --> F["Desempate ou fim da partida<br/>Equipes em desempate ou resultado final"]
    A --> T["Telão visível ao multiplicador e aos participantes"]
    B --> T
    F --> T
    classDef privado fill:#fff1d6,stroke:#a16207,color:#43280a
    classDef publico fill:#dcfce7,stroke:#15803d,color:#123524
    class C,R,I privado
    class A,B,F,T publico
```

## Regras de acesso

| Dados | Quem controla | Quando aparecem no telão |
|---|---|---|
| Nome das equipes | O multiplicador cadastra e edita antes da partida. | Durante a partida. |
| Enunciado e alternativas | O multiplicador cadastra e edita antes da partida. | Somente na respectiva rodada, sem destacar a resposta correta enquanto a rodada estiver aberta. |
| Gabarito | O multiplicador define e consulta no cadastro. | Após o encerramento da rodada. |
| Respostas das equipes | O multiplicador registra e corrige em privado até o encerramento. | Após o encerramento da rodada. |
| Placar | Só o sistema atualiza, ao final da rodada. | Durante a partida. |
| Cronômetro | O sistema controla os 30 segundos, sem pausa manual. | Durante a rodada. |
| Rodada atual | O sistema avança a pedido do multiplicador. | Durante a partida. |
| Perguntas já sorteadas | Só o sistema registra e consulta a lista para evitar repetições. | Nunca. |
| Equipes em desempate | O sistema identifica as equipes que continuam empatadas na liderança. | Durante o desempate. |
| Resultado final | O sistema calcula o resultado. Ninguém pode editá-lo. | Até o início de outra partida. |

## Como verificar a privacidade

1. Antes da partida, confira se o cadastro com os gabaritos fica fora da projeção.
2. Registre a primeira resposta. Enquanto a rodada estiver aberta, o telão deve ocultar as escolhas, o gabarito e as perguntas futuras.
3. Quando todas as equipes responderem ou o tempo acabar, confira se o sistema bloqueia alterações, revela as respostas e atualiza o placar.

Use o modo de tela estendida. Mantenha os controles no computador e leve apenas a janela pública ao telão. Se o projetor espelhar a tela de controle, os participantes poderão ver as escolhas antes da hora.

Consulte a seção 4 do [PRD](PRD.md) para conferir as permissões.