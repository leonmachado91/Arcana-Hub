# Guia de Implementação de Mecânicas de Jogo

### **1.0 Introdução**

Este documento traduz as regras e mecânicas narrativas do sistema "Arcana RPG", conforme descrito no manual, em requisitos de software claros e especificações lógicas para a aplicação Arcana Hub. O objetivo é servir como um guia para os desenvolvedores, detalhando como o sistema deve automatizar, calcular e apresentar as regras do jogo para criar uma experiência fluida e sem atritos para os jogadores. A implementação correta destas mecânicas é fundamental para que o aplicativo seja percebido não como uma barreira, mas como um mestre de jogo (GM) digital imparcial e eficiente.

---

### **2.0 Lógica da Ficha de Personagem Dinâmica**

A ficha do personagem não é um documento estático, mas uma entidade reativa que muda com base nas escolhas do jogador e nos eventos do jogo.

**2.1. Cálculo dos Pontos de Elementos:**

- **Requisito:** Os pontos para os quatro elementos (Fogo, Água, Ar, Terra) não são editáveis diretamente, exceto em circunstâncias específicas (ganho de pontos via Trilha de Progresso). Eles são um valor derivado.
- **Lógica de Implementação (Pseudo-código):**
    
    ```
    function calculateElementPoints(characterAdvantages):
      points = { Fogo: 1, Água: 1, Ar: 1, Terra: 1 } // Base de 1 ponto em cada
    
      for advantage in characterAdvantages:
        element = advantage.element // ex: 'Fogo', 'Ar', etc.
        if element in points:
          points[element] += 1
    
      return points
    
    ```
    
- **Execução:** Este cálculo deve ser executado no frontend sempre que a lista de vantagens do personagem for modificada durante a criação do personagem. O resultado (ex: `{ Fogo: 3, Água: 1, Ar: 2, Terra: 1 }`) é o que é exibido na ficha. Para manter a integridade, uma `Database Function` (Trigger) no PostgreSQL pode ser criada para recalcular e armazenar esses valores em colunas separadas na tabela `characters` (`fire_points`, `water_points`, etc.) sempre que uma entrada em `character_advantages` for modificada. Isso permite que a lógica do "Elemento Secreto" seja aplicada de forma mais simples nas políticas de RLS.

**2.2. Trilha de Progresso e Ganhos de Nível:**

- **Requisito:** A Trilha de Progresso é representada por 10 "caixas", com cada caixa valendo 4 "traços". O progresso é público. Ao atingir marcos, o jogador ganha pontos para distribuir.
- **Lógica de Implementação:**
    - O campo `progress_track` na tabela `characters` armazena o número total de traços (um inteiro de 0 a 40).
    - O frontend interpretará este número para renderizar a UI corretamente (ex: `progress = 9` significa 2 caixas completas e 1 traço na terceira).
    - O narrador, ou um acordo na mesa, determina a dificuldade de uma tarefa (Problemático=1, Perigoso=2, Formidável=4 traços, etc.).
    - O jogador atualiza sua trilha através de um botão "+Progresso" que abre um modal para ele selecionar o nível de dificuldade da tarefa concluída, e o sistema soma os traços correspondentes.
    - Uma `Database Function` deve ser acionada a cada `UPDATE` em `progress_track` para verificar se um marco de ganho de nível foi alcançado (ex: a cada 10 traços/2.5 caixas). Se sim, o sistema deve notificar o jogador (ex: via uma nova tabela `player_notifications`) que ele tem um novo ponto para distribuir.

---

### **3.0 Fluxo Automatizado de Testes de Dificuldade**

Esta mecânica deve ser implementada de forma a proteger a informação secreta do jogador (seus pontos de Elemento).

- **Sequência de Eventos:**
    1. **Iniciação (Narrador):**
        - A UI do Narrador permite selecionar um jogador alvo.
        - Apresenta um formulário para o Narrador inserir: `Dificuldade (número)`, `Elemento Requerido (dropdown)`, `Modificadores (número, ex: -2 ou +1)`.
        - Ao submeter, o frontend chama uma RPC do Supabase: `propose_test(target_user_id, difficulty, element, modifiers)`.
    2. **Notificação (Jogador Alvo):**
        - A RPC envia um evento privado para o cliente do `target_user_id`.
        - O frontend do jogador alvo recebe o evento e lê localmente (sem revelar a ninguém) seus pontos no `Elemento` requerido (ex: Fogo = 2).
        - A UI do jogador exibe um modal claro: "Teste de Fogo | Dificuldade: 10 (+1 modificador) | Você rolará 2d6. Clique para rolar".
    3. **Execução e Resultado (Jogador Alvo):**
        - O jogador clica. O frontend realiza a rolagem (ex: `resultado = rolar(2, d6)`).
        - Calcula o `resultado_final = resultado + modificadores`.
        - Determina o status de `sucesso = (resultado_final >= difficulty)`.
        - Exibe o resultado completo para o jogador.
    4. **Declaração Pública:**
        - O frontend do jogador alvo chama outra RPC: `declare_result(campaign_id, final_result, difficulty, success)`.
        - A RPC valida a requisição e transmite um evento público no canal da campanha.
        - Todos os clientes recebem este evento e exibem a notificação pública: "SUCESSO! Leon obteve 11 vs Dificuldade 10."

---

### **4.0 Sequência de Combate Guiado**

O sistema guiará os jogadores passo a passo através da resolução do combate.

- **Sequência de Eventos:**
    1. **Iniciação (Atacante):**
        - O jogador seleciona um alvo e a ação "Atacar".
        - Se o alvo for um NPC, o Narrador receberá as notificações e fará as rolagens pelo NPC.
    2. **Rolagem de Ataque (Fogo):**
        - O sistema segue o mesmo fluxo do "Teste de Dificuldade", mas para o Atacante, requisitando uma rolagem de Fogo. O número de dados é secreto. O resultado é armazenado temporariamente no backend (ex: em uma tabela `combat_turns`).
    3. **Rolagem de Defesa (Terra):**
        - Imediatamente após a conclusão da rolagem de ataque, o sistema notifica o Defensor para rolar seus dados de Terra.
    4. **Resolução do Conflito:**
        - Uma `Database Function` é acionada quando ambas as rolagens (ataque e defesa) estiverem registradas.
        - A função compara os resultados e determina o desfecho: Sucesso do Ataque, Sucesso da Defesa ou Empate.
        - O resultado é salvo e transmitido via Realtime para todos os jogadores.
    5. **Cálculo do Dano (em caso de Sucesso do Ataque):**
        - O sistema notifica o **Defensor** para fazer a rolagem de "Gravidade da Condição" (2d6). A regra é:
            - *Resultados Iguais de 6:* Sem dano, -1 na próxima defesa.
            - *Resultados Diferentes:* Condição Leve.
            - *Resultados Iguais (exceto 1 e 6):* Condição Moderada.
            - *Resultados Iguais de 1:* Condição Grave.
        - O resultado desta rolagem determina a intensidade. O Atacante então recebe uma interface para escolher qual Estado (da lista `static_states` ou um estado customizado) foi aplicado com aquela intensidade.
    6. **Aplicação do Estado:**
        - O Estado e sua Intensidade são salvos na tabela `active_states`, associados ao personagem do Defensor, e a mudança é refletida no Dashboard para todos.

---

### **5.0 Gestão de Estados e Duração**

- **Requisito:** Os estados têm durações e regras de resolução diferentes conforme sua intensidade.
- **Lógica de Implementação:**
    - **Leve:** A remoção é manual. O aplicativo pode mostrar um contador de turnos ao lado do estado na ficha privada do jogador. Quando o contador expirar, um botão "Remover" pode ser habilitado.
    - **Moderado:** A cada 3 turnos, o sistema deve notificar o jogador para que ele faça um novo teste (2d6). Esta pode ser uma notificação na UI, acionada pela contagem de turnos. O resultado deste teste determinará se a condição se mantém, melhora ou piora, algo que o jogador ajusta manualmente.
    - **Grave:** Requer tratamento manual (uma ação narrativa). O sistema deve apenas apresentar uma notificação periódica (a cada 3 turnos) para o teste de sobrevivência.

Esta abordagem de notificar e guiar em vez de automatizar 100% a progressão dos estados dá flexibilidade à narração, ao mesmo tempo em que lembra os jogadores das regras mecânicas.