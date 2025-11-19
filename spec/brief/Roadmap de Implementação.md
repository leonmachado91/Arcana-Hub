### **Marco 0: Fundação e Configuração do Projeto (A Fundação)**

*Objetivo: Preparar todo o ambiente de desenvolvimento. Nenhum recurso visível para o usuário final ainda.*

- [x]  **Ambiente de Desenvolvimento:**
    - [x]  Iniciar o projeto Frontend (ex: Vue/Nuxt ou React/Next).
    - [x]  Instalar as dependências principais (framework, cliente Supabase, TypeScript).
    - [x]  Configurar a estrutura de pastas do projeto (componentes, views/pages, services).
    - [x]  Criar o componente de layout principal (App Shell) com a navegação básica.
- [x]  **Backend (Supabase):**
    - [x]  Criar um novo projeto no Supabase.
    - [x]  Salvar as chaves de API e URL no ambiente do frontend de forma segura.
    - [x]  Criar o schema inicial do banco de dados (SQL script) com as tabelas `users` e `campaigns`.
    - [x]  Configurar o Supabase Auth (ativar a autenticação por e-mail/senha, por exemplo).
    - [x]  Habilitar o Row Level Security (RLS) nas tabelas, com uma política inicial de negação total (`DENY ALL`).

### **Marco 1: A Experiência de um Jogador (O Esqueleto)**

*Objetivo: Ter um fluxo funcional para um único jogador. Ele deve ser capaz de criar uma conta, criar uma campanha (que ninguém pode entrar ainda) e criar um personagem para si mesmo.*

- [ ]  **Autenticação e Perfil:**
    - [ ]  Criar a UI para a tela de Login/Criação de Perfil.
    - [ ]  Conectar a UI ao Supabase Auth para registrar novos usuários e fazer login.
    - [ ]  Implementar o upload da foto de perfil para o Supabase Storage.
    - [ ]  Implementar a primeira política RLS: "Usuários podem ler e atualizar seu próprio perfil na tabela `users`".
- [ ]  **Gestão de Campanhas (Solo):**
    - [ ]  Criar a UI do Menu Principal, com o botão "Criar Nova Campanha".
    - [ ]  Implementar o formulário para criação de campanha e conectar ao Supabase para inserir dados na tabela `campaigns`.
    - [ ]  Implementar a UI para listar "Minhas Campanhas" no menu, buscando dados do Supabase.
    - [ ]  Implementar RLS: "Usuários podem criar campanhas" e "Usuários podem ler campanhas das quais são host".
- [ ]  **Criação de Personagem (Solo):**
    - [ ]  Criar a UI do fluxo de criação de personagem em várias etapas.
    - [ ]  Popular a UI com dados das tabelas estáticas (`static_advantages`, `static_disadvantages`).
    - [ ]  Implementar a lógica de frontend para a regra "1 Desvantagem = +1 Vantagem".
    - [ ]  Implementar a lógica de cálculo de Pontos de Elementos com base nas Vantagens.
    - [ ]  Conectar o fluxo ao Supabase para salvar o personagem finalizado na tabela `characters`.
    - [ ]  Implementar RLS: "Usuários podem criar personagens para si mesmos" e "Usuários podem ler e escrever em seus próprios personagens".

### **Marco 2: A Conexão Multiplayer (O Coração Social)**

*Objetivo: Permitir que múltiplos jogadores se conectem à mesma campanha e se vejam em uma sala de espera.*

- [ ]  **Sistema de Convite:**
    - [ ]  Implementar a geração automática de `invite_code` único na criação da campanha.
    - [ ]  Criar a UI no Menu Principal para "Entrar em uma Campanha" com o campo para o código.
    - [ ]  Implementar a lógica de validação do código e adição do jogador à tabela `campaign_players`.
- [ ]  **Sala de Espera em Tempo Real:**
    - [ ]  Criar a UI da Sala de Espera, que exibe a lista de jogadores.
    - [ ]  Implementar a subscrição ao canal Realtime da campanha.
    - [ ]  Implementar a lógica de frontend para adicionar/remover jogadores da lista da UI conforme os eventos Realtime de `INSERT` e `DELETE` em `campaign_players` são recebidos.
    - [ ]  Implementar o botão "Iniciar" que é visível apenas para o Host.
- [ ]  **Políticas de Segurança (RLS):**
    - [ ]  Refinar as políticas para que "Membros de uma campanha possam ler os dados públicos da campanha".
    - [ ]  Implementar políticas em `campaign_players` para permitir que usuários se adicionem e que o Host possa remover outros.

### **Marco 3: O Ritual da Criação (A Magia Colaborativa)**

*Objetivo: Implementar o fluxo complexo e interativo de criação de mundo.*

- [ ]  **Fluxo Guiado:**
    - [ ]  Criar as diferentes UIs para a criação colaborativa: a tela da tarefa do jogador sorteado, a tela do observador e a tela da "Grande Revelação".
    - [ ]  Implementar a lógica no backend (via RPC ou Database Function) para sortear as tarefas quando o Host inicia.
- [ ]  **Sincronização e Estado:**
    - [ ]  Implementar o fluxo de "escolhas cegas", onde as submissões são salvas sem serem transmitidas.
    - [ ]  Criar a Database Function (Trigger) que detecta a quarta submissão e envia o evento `world.revealed` para todos no canal.
    - [ ]  Implementar a transição de tela sincronizada para todos os jogadores entre os passos.

### **Marco 4: A Sala de Jogo (O Tabuleiro)**

*Objetivo: Levar todos os jogadores para a tela principal do jogo e exibir corretamente todas as informações públicas e privadas.*

- [ ]  **Dashboard Central:**
    - [ ]  Criar o componente UI do Dashboard principal.
    - [ ]  Implementar a busca e exibição dos dados públicos: nome da cena/turno, cartas de tarô ativas.
- [ ]  **Visão Pública dos Personagens:**
    - [ ]  Criar a VIEW `public_characters` no Supabase.
    - [ ]  Implementar as políticas de RLS que permitem que membros da campanha leiam desta view.
    - [ ]  O frontend deve buscar e exibir a lista de resumos de personagens, mostrando apenas informações públicas (Nome, Foto, Trilha de Progresso, Estados Ativos).
- [ ]  **Visão Privada (Ficha do Jogador):**
    - [ ]  Criar o componente UI da barra lateral com o resumo da ficha do próprio jogador.
    - [ ]  Implementar a lógica para o jogador abrir sua ficha completa, buscando os dados secretos da tabela `characters` base (`secret`, `objective`, `vantagens`, etc.).

### **Marco 5: Interatividade e Ferramentas (As Ações do Jogo)**

*Objetivo: Dar vida à sala de jogo, permitindo que os jogadores realizem as ações básicas.*

- [ ]  **Gerenciamento de Cena e Turno:**
    - [ ]  Implementar o botão "Finalizar Cena" para o Narrador, que chama uma RPC para atualizar o estado da campanha e promove o próximo narrador.
    - [ ]  Implementar a lógica de turno interno da cena e o botão "Passar Turno".
- [ ]  **Oráculo do Tarô:**
    - [ ]  Criar a UI do baralho de Tarô para o Narrador.
    - [ ]  Implementar a lógica para sortear as cartas e atualizar a tabela `current_scene_tarot`, que por sua vez atualizará o Dashboard de todos via Realtime.
- [ ]  **Rolagem de Dados Simples:**
    - [ ]  Criar o modal/UI para rolagem de dados genérica.
    - [ ]  Implementar o envio de um evento público `dice.rolled` para que todos vejam a rolagem.
- [ ]  **Gestão de Ficha:**
    - [ ]  Permitir que o jogador adicione/remova estados em sua própria ficha.
    - [ ]  Permitir que o jogador atualize sua Trilha de Progresso.

### **Marco 6: Mecânicas Avançadas (A Automação Inteligente)**

*Objetivo: Implementar os fluxos mais complexos que tornam a aplicação um verdadeiro assistente de jogo.*

- [ ]  **Teste de Dificuldade Guiado:**
    - [ ]  Implementar todo o fluxo: UI do Narrador -> RPC privada -> UI do Jogador -> Rolagem local -> RPC pública -> Notificação para todos.
    - [ ]  Testar exaustivamente para garantir que nenhuma informação sobre os Elementos vaze.
- [ ]  **Fluxo de Combate Guiado:**
    - [ ]  Implementar a sequência completa: Iniciação -> Rolagem de Ataque (Fogo) -> Rolagem de Defesa (Terra) -> Resolução -> Rolagem de Gravidade -> Aplicação do Estado.
    - [ ]  Implementar a lógica para lidar com ataques contra NPCs, onde o Narrador faz as rolagens.
    - [ ]  Adicionar a capacidade de o narrador inserir modificadores em qualquer etapa.

### **Marco 7: Polimento e Lançamento (A Finalização)**

*Objetivo: Preparar a aplicação para ser usada, focando na qualidade da experiência e na correção de bugs.*

- [ ]  **UI/UX e Polimento Visual:**
    - [ ]  Revisar toda a aplicação para consistência visual e de interação.
    - [ ]  Adicionar as micro-interações e animações (transições, feedback de botões).
    - [ ]  Garantir que o design responsivo esteja funcionando perfeitamente em diferentes tamanhos de tela de celular.
- [ ]  **Testes e Correção de Bugs:**
    - [ ]  Realizar uma sessão de jogo completa (do início ao fim) com um grupo de teste.
    - [ ]  Listar e corrigir todos os bugs encontrados no fluxo de jogo.
    - [ ]  Testar cenários de borda (ex: um jogador perde a conexão e volta).
- [ ]  **Preparação para Lançamento:**
    - [ ]  Configurar o processo de build para produção.
    - [ ]  Fazer o deploy do frontend em uma plataforma como Vercel ou Netlify.
    - [ ]  Compartilhar o link com o seu grupo de amigos e jogar