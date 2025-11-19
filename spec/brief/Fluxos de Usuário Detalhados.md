# Fluxos de Usuário Detalhados

### **1.0 Introdução**

Este documento serve como um mapa narrativo da jornada do usuário dentro da aplicação Arcana Hub. Ele descreve, passo a passo, as sequências de ações que um usuário realiza e as respostas correspondentes do sistema, desde o primeiro contato com a aplicação até a jogabilidade principal. O objetivo deste artefato é fornecer uma clareza inequívoca para as equipes de UI/UX e desenvolvimento frontend, garantindo que a lógica da aplicação e a experiência do usuário estejam perfeitamente alinhadas com a visão do projeto.

---

### **Fluxo 1: Primeiro Acesso e Onboarding**

Este fluxo descreve a experiência de um usuário ao abrir a aplicação pela primeira vez e o de um usuário que retorna.

**1.1. Novo Usuário:**

- **Ação do Usuário:** Abre o webapp pela primeira vez.
- **Resposta do Sistema:** A aplicação detecta que não há perfil de usuário localmente armazenado e exibe a tela de "Login/Criação de Perfil". A tela contém:
    - Um campo de texto: "Como quer ser chamado?".
    - Um botão para "Escolher Foto de Perfil" que abre a galeria do dispositivo.
    - Um botão "Jogar".
- **Ação do Usuário:** Preenche seu nome, seleciona uma foto e clica em "Jogar".
- **Resposta do Sistema:**
    1. Cria uma nova entrada na tabela `auth.users` do Supabase.
    2. Usa o ID retornado para criar uma entrada correspondente na tabela `users`, armazenando o `username`.
    3. Faz o upload da foto de perfil para o Supabase Storage e salva a URL retornada no campo `avatar_url` da tabela `users`.
    4. Armazena localmente a sessão do usuário (ex: em `localStorage`).
    5. Redireciona o usuário para o Menu Principal.

**1.2. Usuário Recorrente:**

- **Ação do Usuário:** Abre o webapp.
- **Resposta do Sistema:** A aplicação detecta uma sessão de usuário válida armazenada localmente. O sistema verifica a validade da sessão com o Supabase Auth e, sendo válida, ignora a tela de Login e leva o usuário diretamente para o Menu Principal.

---

### **Fluxo 2: Navegação Principal e Gerenciamento de Campanhas**

Este fluxo descreve as ações disponíveis no Menu Principal.

**2.1. Criar Nova Campanha:**

- **Ação do Usuário:** Clica no botão "Criar Nova Campanha".
- **Resposta do Sistema:** Apresenta uma tela/modal onde o usuário insere o "Nome da Campanha".
- **Ação do Usuário:** Digita o nome e clica em "Criar".
- **Resposta do Sistema:**
    1. Cria uma nova entrada na tabela `campaigns`, associando o `host_user_id` ao usuário atual.
    2. Gera um `invite_code` único e o salva na entrada da campanha.
    3. Adiciona o usuário host à tabela de junção `campaign_players`.
    4. Redireciona o Host para a "Sala de Espera", exibindo o `invite_code` para que ele possa compartilhar.

**2.2. Entrar em uma Campanha:**

- **Ação do Usuário:** Clica em "Entrar em uma Campanha".
- **Resposta do Sistema:** Exibe uma interface com:
    - Um campo para inserir o "Código da Sala".
    - Listas de campanhas (Online, Offline, Minhas).
- **Ação do Usuário:** Insere um código de convite válido e confirma.
- **Resposta do Sistema:**
    1. Verifica a existência e validade do `invite_code` na tabela `campaigns`.
    2. Adiciona o jogador à tabela `campaign_players` para a campanha correspondente.
    3. Redireciona o jogador para a "Sala de Espera". O evento de um novo jogador entrando é transmitido via Realtime para todos na sala.

---

### **Fluxo 3: Criação Colaborativa do Mundo**

Este fluxo começa na Sala de Espera e descreve a fase interativa de setup.

**3.1. Sala de Espera:**

- **Interface (Host):** Vê a lista de jogadores conectados e um botão "Iniciar Criação do Mundo".
- **Interface (Jogador):** Vê a lista de jogadores conectados e uma mensagem "Aguardando o host iniciar".
- **Ação do Host:** Quando todos os jogadores estiverem presentes, clica em "Iniciar Criação do Mundo".
- **Resposta do Sistema:** Transmite um evento Realtime que move a tela de todos os jogadores simultaneamente para o Passo 1: Parâmetros do Mundo. O backend sorteia e atribui as quatro responsabilidades aos jogadores.

**3.2. Passo 1: Definição dos Parâmetros (Escolhas Cegas):**

- **Interface (Jogador Sorteado):** Vê uma tela focada apenas em sua tarefa (ex: "Sua tarefa: Escolha o Gênero da Campanha") com um campo de texto e um botão de confirmação.
- **Interface (Jogador Observador):** Vê uma tela indicando que as definições estão em progresso e quem é responsável por cada parâmetro, mas sem ver o conteúdo sendo digitado (ex: "Gênero (Aguardando [Nome do Jogador])...").
- **Ação do Jogador Sorteado:** Preenche seu parâmetro e confirma. Sua interface mostra que a tarefa foi concluída e agora ele aguarda os outros.
- **Resposta do Sistema:** Salva a resposta no backend sem revelá-la. Quando o quarto e último parâmetro é submetido, o sistema aciona o evento "Grande Revelação".
- **Evento "Grande Revelação":** Um evento Realtime é enviado a todos os clientes com os quatro parâmetros definidos. A interface de todos os jogadores é atualizada para mostrar a combinação completa de Gênero, Adjetivo, Local e Época, pela primeira vez.
- **Resposta do Sistema:** Após a revelação, transiciona automaticamente todos os jogadores para o Passo 2.

**3.3. Passos 2 e 3: Declarações e Segredos:**

- **Fluxo (Declarações):** A interface mostra os parâmetros revelados como contexto. Cada jogador tem um campo de texto para escrever uma declaração sobre o mundo e submetê-la. As declarações submetidas aparecem em uma lista visível para todos.
- **Fluxo (Segredos):** A interface pede a cada jogador que escreva, em segredo, um segredo de personagem. Essas submissões são enviadas para o backend e **não** são visíveis para os outros jogadores.
- **Resposta do Sistema:** Após todos submeterem seus segredos, o sistema transiciona todos os jogadores para a fase de Criação de Personagem.

---

### **Fluxo 4: Criação de Personagem (Individual e Secreto)**

Este fluxo é individual para cada jogador.

**4.1. Recebimento do Segredo:**

- **Resposta do Sistema:** O backend sorteia um dos segredos submetidos no passo anterior e o atribui a cada personagem, garantindo que ninguém receba o próprio segredo.
- **Interface:** A primeira tela mostra ao jogador: "O seu Segredo é: [Texto do segredo]".

**4.2. Preenchimento da Ficha:**

- **Ação do Usuário:** Progride através de uma série de telas para preencher:
    - Informações Básicas (Nome, Idade, Foto, Descrição).
    - Background (História, Traços de Personalidade).
    - Objetivo Principal (inspirado pelo Segredo recebido).
    - Vantagens e Desvantagens: A interface mostra a lista de Vantagens e Desvantagens. A seleção é regida pela regra "1 Desvantagem = +1 Ponto de Vantagem". O sistema impede a seleção de mais vantagens do que o permitido.
- **Resposta do Sistema:** Conforme o usuário seleciona as Vantagens, a aplicação recalcula em tempo real e exibe os pontos dos Elementos correspondentes.
- **Ação do Usuário:** Finaliza e confirma a criação do personagem.
- **Resposta do Sistema:** Salva todos os dados na tabela `characters`. Quando o último jogador confirma, o sistema inicia a transição para a Sala de Jogo.

---

### **Fluxo 5: Dinâmica da Sala de Jogo**

Este fluxo descreve a experiência principal da aplicação.

**5.1. Início da Cena:**

- **Resposta do Sistema:** Define a ordem de narração e seleciona o primeiro Narrador. A tela de todos mostra: "Cena 1 - O Narrador da vez é: [Nome do Narrador]".
- **Interface (Narrador):** Vê a interface do Tarô com um botão "Tirar as Cartas".
- **Ação do Narrador:** Clica em "Tirar as Cartas".
- **Resposta do Sistema:** Sorteia uma carta de cada baralho, salva o resultado na tabela `current_scene_tarot` e, via Realtime, exibe as quatro palavras sorteadas para todos os jogadores no Dashboard. O jogo agora está ativo no primeiro turno da primeira cena.

**5.2. Teste de Dificuldade (Fluxo Secreto):**

- **Ação do Narrador:** Clica em um personagem alvo na UI e seleciona "Propor Teste". Insere Dificuldade, Elemento Requerido e Modificadores opcionais.
- **Resposta do Sistema:** Envia um evento privado (ex: usando `realtime.send`) ou uma chamada RPC segura apenas para o jogador alvo.
- **Interface (Jogador Alvo):** Recebe uma notificação com os detalhes do teste. A UI exibe o número de dados que ele irá rolar (com base nos seus pontos de Elemento secretos). Ex: "Você rolará 2d6. Clique para rolar".
- **Ação do Jogador Alvo:** Clica para rolar.
- **Resposta do Sistema (Frontend do Alvo):** Executa a rolagem, calcula o resultado final (rolagem + modificadores). Exibe o resultado detalhado para ele.
- **Resposta do Sistema (Backend):** O frontend do jogador alvo envia o *resultado final* para o backend, que por sua vez transmite um evento Realtime público.
- **Interface (Todos):** A interface de todos os jogadores é atualizada com o resultado público: "SUCESSO: [Nome do Jogador] obteve um resultado 12 (Dificuldade 10)". A quantidade de dados rolados não é revelada.

**5.3. Fluxo de Combate Automatizado:**

- **Ação do Narrador ou Jogador (Atacante):** Seleciona um personagem alvo e a opção "Atacar".
- **Resposta do Sistema:** Inicia o fluxo de combate guiado.
    1. Notifica o Atacante para rolar seus dados de **Fogo**. O atacante rola.
    2. Notifica o Defensor para rolar seus dados de **Terra**. O defensor rola.
    3. O sistema compara os resultados finais (rolagens + modificadores, se houver).
    4. Via Realtime, anuncia o resultado para todos: "[Atacante] ataca [Defensor]... Ataque bem-sucedido!" (ou falhou, ou empate).
    5. Em caso de sucesso do ataque, o sistema notifica o Atacado para rolar pela "Gravidade da Condição" (2d6). O resultado é usado para definir a intensidade (Leve, Moderado, Grave) de um novo estado a ser aplicado.

**5.4. Final de Turno e Cena:**

- **Ação do Jogador (se for sua vez):** Clica em "Passar Turno".
- **Resposta do Sistema:** Atualiza o turno para o próximo jogador na ordem da cena.
- **Ação do Narrador:** Clica em "Finalizar Cena".
- **Resposta do Sistema:**
    1. Incrementa o contador de `current_scene` na campanha.
    2. Promove o próximo jogador na `narration_order` para ser o `current_narrator_id`.
    3. Limpa os dados da `current_scene_tarot`.
    4. Via Realtime, atualiza a interface de todos os jogadores para refletir a nova cena, o novo narrador, e apresentar novamente a interface do Tarô para o novo Narrador.