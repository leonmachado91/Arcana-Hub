# Sincronização em Tempo Real e Modelo de Eventos

### **1.0 Introdução**

A experiência do Arcana Hub como uma "mesa de jogo digital" compartilhada depende criticamente da sua capacidade de sincronizar o estado do jogo entre todos os participantes de forma instantânea e confiável. Este documento descreve a estratégia de sincronização utilizando o serviço Supabase Realtime e define o modelo de eventos que a aplicação irá seguir. O objetivo é criar a percepção de um ambiente único e "vivo", onde as ações de um jogador têm consequências imediatas e visíveis para todos os outros, eliminando a necessidade de atualizações manuais e mantendo todos na mesma página da história.

### **2.0 Arquitetura da Sincronização**

A arquitetura será baseada no sistema de "broadcast" do Supabase, que notifica os clientes subscritos sobre mudanças (INSERT, UPDATE, DELETE) em tabelas específicas do banco de dados.

- **Canal de Comunicação:** Para cada campanha ativa, um único canal Realtime será criado. O nome do canal será padronizado e derivado do `id` da campanha (ex: `campaign:<campaign_id>`). Todos os jogadores que entrarem em uma campanha deverão se inscrever neste canal para enviar e receber eventos. Esta abordagem granular garante que os eventos de uma campanha não sejam transmitidos para jogadores de outras campanhas.
- **Fonte da Verdade:** O banco de dados PostgreSQL do Supabase é, e sempre será, a única fonte da verdade para o estado do jogo. O cliente (webapp) reflete o estado do banco de dados; ele nunca mantém um estado autoritativo independente por longos períodos. Quando um cliente se reconecta, ele deve buscar o estado mais recente do banco de dados para garantir a consistência.
- **Modelo de Operação:** A maioria dos eventos será acionada por mudanças nos dados (`Data Change Events`). Um jogador realiza uma ação, o cliente atualiza uma linha no banco de dados e o Supabase transmite essa mudança para os outros clientes. Para ações que precisam ser privadas ou são mais efêmeras, utilizaremos `RPCs` (Remote Procedure Calls) e `Broadcast Events` específicos.

---

### **3.0 Catálogo de Eventos Sincronizados**

A seguir está uma lista dos eventos de jogo chave que devem ser sincronizados em tempo real, a fonte de dados que os aciona, e como a interface do cliente deve reagir a eles.

**3.1. Eventos da Fase de Preparação (Sala de Espera)**

- **Evento:** `player.joined` (Um jogador entrou na sala de espera)
    - **Acionador:** `INSERT` na tabela `campaign_players`.
    - **Payload do Evento:** Dados do novo jogador (ID, username, avatar_url) via broadcast da linha inserida.
    - **Reação do Cliente:** Adicionar o novo jogador à lista de jogadores na UI da Sala de Espera.
- **Evento:** `player.left` (Um jogador saiu da sala/campanha)
    - **Acionador:** `DELETE` na tabela `campaign_players`.
    - **Payload do Evento:** ID do jogador que saiu.
    - **Reação do Cliente:** Remover o jogador da lista de jogadores na UI.
- **Evento:** `campaign.creation_started` (O Host iniciou a criação do mundo)
    - **Acionador:** `UPDATE` na tabela `campaigns` (campo `status` de 'pending' para 'creating').
    - **Payload do Evento:** O novo status da campanha.
    - **Reação do Cliente:** Mudar a view de todos os jogadores da Sala de Espera para a primeira tela da Criação de Campanha (Passo 1: Parâmetros).

**3.2. Eventos da Fase de Criação Colaborativa**

- **Evento:** `world_parameter.submitted` (Um jogador submeteu seu parâmetro de mundo)
    - **Acionador:** `UPDATE` no backend (numa tabela temporária ou `UPDATE` nos campos `world_genre`, etc., na tabela `campaigns`).
    - **Payload do Evento:** (Se as escolhas fossem visíveis em tempo real) Nome do parâmetro e valor. Para "escolhas cegas", o payload pode apenas indicar que uma submissão foi feita (ex: `parameter: 'genre', status: 'submitted'`).
    - **Reação do Cliente:** Atualizar o status do parâmetro correspondente na UI dos jogadores observadores (de "Aguardando" para "Resposta Recebida!").
- **Evento:** `world.revealed` ("A Grande Revelação" dos parâmetros)
    - **Acionador:** Detecção pelo backend de que o último parâmetro foi submetido. Pode ser implementado via `Broadcast Event` enviado por uma `Database Function` (Trigger).
    - **Payload do Evento:** Um objeto contendo os quatro parâmetros: `{ genre, adjective, location, era }`.
    - **Reação do Cliente:** Atualizar a UI de todos os jogadores para exibir a combinação completa de parâmetros do mundo, e depois de um breve delay, transicionar para o próximo passo.

**3.3. Eventos da Sala de Jogo (Core Gameplay)**

- **Evento:** `scene.started` (Uma nova cena começou)
    - **Acionador:** `UPDATE` na tabela `campaigns` (campos `current_scene` e `current_narrator_id` são alterados).
    - **Payload do Evento:** A linha atualizada da campanha com o novo número da cena e o ID do novo narrador.
    - **Reação do Cliente:** Atualizar o Dashboard para mostrar "Cena X". Destacar o avatar do novo Narrador. Limpar as cartas de Tarô da cena anterior da UI. Apresentar o botão "Tirar as Cartas" para o Narrador.
- **Evento:** `tarot.drawn` (As cartas da cena foram tiradas)
    - **Acionador:** `INSERT` ou `UPDATE` na tabela `current_scene_tarot` para a campanha atual.
    - **Payload do Evento:** Os IDs das quatro cartas sorteadas (verbo, tema, adjetivo, emoção).
    - **Reação do Cliente:** Exibir as quatro palavras correspondentes às cartas no Dashboard para todos os jogadores.
- **Evento:** `turn.changed` (A vez de agir passou para o próximo jogador na cena)
    - **Acionador:** `UPDATE` no estado da campanha (um novo campo `current_player_turn_id` na tabela `campaigns` ou uma lógica similar).
    - **Payload do Evento:** O ID do jogador cujo turno agora está ativo.
    - **Reação do Cliente:** Destacar o jogador da vez na lista de personagens. Exibir o botão "Passar Turno" apenas para o jogador da vez.
- **Evento:** `character.state_changed` (Um personagem teve seus dados públicos alterados)
    - **Acionador:** `UPDATE` em uma linha da tabela `characters` (especificamente nos campos `progress_track` ou `name`).
    - **Payload do Evento:** A linha atualizada do personagem.
    - **Reação do Cliente:** Atualizar o display da Trilha de Progresso do personagem no Dashboard.
- **Evento:** `character.condition_added_or_updated` (Um novo estado foi aplicado ou a intensidade de um estado mudou)
    - **Acionador:** `INSERT` ou `UPDATE` na tabela `active_states`.
    - **Payload do Evento:** Os detalhes do estado (nome, intensidade) e o `character_id` associado.
    - **Reação do Cliente:** Adicionar o ícone/nome do estado ao personagem correspondente no Dashboard. Alterar a cor do nome do personagem com base na intensidade do estado mais grave (`Moderado` -> Amarelo, `Grave` -> Vermelho).

**3.4. Eventos "Efêmeros" (Broadcast e RPCs)**

Estes eventos representam ações momentâneas que não necessariamente precisam de persistência no banco de dados da mesma forma que o estado principal do jogo, ou requerem privacidade.

- **Evento:** `test.proposed` (Um teste de dificuldade foi proposto a um jogador)
    - **Acionador:** Chamada de uma RPC `propose_test(target_user_id, difficulty, element)` pelo cliente do Narrador. A RPC não escreve no banco, mas envia um `Broadcast Event` privado.
    - **Payload do Evento:** `{ difficulty, element, modifiers }`.
    - **Canal:** Um canal privado `user:<user_id>` ou enviado com a função `broadcast.send()` para um cliente específico.
    - **Reação do Cliente (Alvo):** Exibir o modal/pop-up do Teste de Dificuldade com as informações recebidas.
- **Evento:** `test.result_declared` (O resultado público de um teste foi declarado)
    - **Acionador:** Cliente do jogador que realizou o teste, após calcular o resultado, chama uma RPC `declare_test_result(final_result, success_status)`. A RPC então envia um `Broadcast Event` público para o canal da campanha.
    - **Payload do Evento:** `{ character_name, final_result, difficulty, success }`.
    - **Canal:** Canal da campanha (`campaign:<campaign_id>`).
    - **Reação do Cliente (Todos):** Exibir uma notificação temporária ("toast") ou uma entrada em um log de eventos com o resultado da rolagem, sem revelar a quantidade de dados.
- **Evento:** `dice.rolled` (Animação visual de rolagem de dados)
    - **Acionador:** O jogador clica para rolar dados. Pode acionar um `Broadcast Event`.
    - **Payload do Evento:** `{ roller_name, dice_type_and_count }`.
    - **Reação do Cliente (Todos):** Exibir uma animação visual dos dados sendo rolados no centro da tela de todos para criar a sensação de uma rolagem compartilhada. *Nota: Este evento é puramente cosmético e pode ser despriorizado se a complexidade for muito alta para o MVP.*

### **4.0 Gestão de Conectividade**

O cliente deve monitorar ativamente seu status de conexão com o Supabase Realtime.

- **Ao Perder Conexão:** A UI deve indicar claramente que a conexão foi perdida (ex: um ícone de "offline"). Todas as ações que exigem escrita no backend devem ser desabilitadas para prevenir inconsistências.
- **Ao Reconectar:** Ao restabelecer a conexão, o cliente deve realizar uma "busca de reconciliação", requisitando o estado completo da campanha (`campaigns`, `characters`, `active_states`, `current_scene_tarot`) para garantir que sua visão local do jogo seja 100% precisa e atualizada.