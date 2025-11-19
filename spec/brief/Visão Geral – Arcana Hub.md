# Visão Geral – Arcana Hub

### **1.0 Resumo Executivo**

O Arcana Hub é uma aplicação web (webapp) projetada para ser o centro nevrálgico da experiência de jogo do sistema "Arcana RPG". O seu propósito fundamental é servir como uma ferramenta dedicada e imersiva para um grupo de amigos, facilitando a gestão da campanha, a criação colaborativa do mundo, a manutenção das fichas de personagem e a execução das mecânicas centrais do jogo. A aplicação substitui a necessidade de ferramentas de anotação manuais, planilhas ou plataformas genéricas, oferecendo um ambiente digital que não só organiza a informação, mas também protege os segredos, guia as regras e aprofunda a imersão na narrativa compartilhada.

O foco do projeto é a funcionalidade e a fluidez da experiência para um grupo privado. Não se destina a ser uma plataforma pública de busca por jogadores, mas sim uma "mesa de jogo digital" para grupos preexistentes. A tecnologia central escolhida é o Supabase, que servirá como backend-as-a-service (BaaS), gerenciando a autenticação de usuários, o banco de dados e, crucialmente, a sincronização de eventos em tempo real entre todos os jogadores. O frontend será um webapp responsivo com uma abordagem mobile-first, garantindo a acessibilidade e usabilidade em dispositivos móveis, que é o caso de uso primário (jogadores em um mesmo ambiente físico, cada um com seu celular).

### **2.0 Filosofia do Projeto**

O desenvolvimento do Arcana Hub deve ser guiado por quatro princípios fundamentais que refletem a essência da experiência de jogo desejada.

1. **Princípio da Imersão Acima de Tudo:** A aplicação não é um utilitário, é uma extensão da mesa de jogo. Cada elemento da interface, transição e interação deve servir para aprofundar a imersão na atmosfera do jogo. A direção de arte sofisticada, com temas de tarô e uma paleta de cores sóbria, é a manifestação visual deste princípio. A funcionalidade nunca deve quebrar o fluxo narrativo.
2. **Princípio do "Guardião de Segredos":** A aplicação tem a responsabilidade ativa de proteger a informação assimétrica, que é o coração da tensão e do mistério de Arcana RPG. O sistema deve garantir, por design, que Segredos, Objetivos e os valores dos Elementos de um personagem sejam absolutamente impenetráveis para outros jogadores. O aplicativo não é apenas uma ferramenta passiva; ele é um confidente digital para cada jogador.
3. **Princípio da Experiência Compartilhada e Síncrona:** O Arcana Hub é construído sob a premissa de que os jogadores estão vivenciando a história juntos, ao mesmo tempo. A sincronização de eventos em tempo real é um requisito não-negociável. Mudanças de turno, resultados de dados, sorteios de tarô e atualizações de estado devem ser percebidos como instantâneos por todos os participantes, replicando a sensação de ações acontecendo em uma mesa física.
4. **Princípio do Jogo Guiado, Não Restritivo:** A aplicação deve automatizar as regras mais complexas ou que mais se beneficiam da computação (fluxos de combate, testes de dificuldade, cálculo de atributos) para liberar a carga cognitiva dos jogadores, permitindo que eles foquem na narração e interpretação. Contudo, essa automação deve ser sentida como um suporte, não como uma restrição, permitindo flexibilidade através de modificadores manuais controlados pelo narrador.

### **3.0 Escopo do Produto**

As funcionalidades essenciais que compõem a primeira versão funcional (MVP) do Arcana Hub são:

- **Gestão de Usuário e Campanha:**
    - Criação de perfil de usuário local (nome, foto).
    - Capacidade de criar uma nova campanha como Host.
    - Sistema de convite via código de sala simples para outros jogadores entrarem na campanha.
    - Listagem de campanhas anteriores para fácil acesso e continuação.
- **Fluxo de Criação Colaborativa:**
    - Mecanismo de sala de espera para os jogadores se conectarem antes do início.
    - Sistema de sorteio para atribuir a definição dos quatro parâmetros do mundo (Gênero, Adjetivo, Local, Época) a quatro jogadores distintos.
    - Implementação da mecânica de "escolhas cegas", onde as respostas permanecem secretas até que todas tenham sido submetidas, culminando em uma "grande revelação" síncrona para todos os jogadores.
    - Criação sequencial e colaborativa de "Declarações" sobre o mundo e "Segredos" que serão sorteados posteriormente.
- **Criação de Personagem Individual e Secreta:**
    - Fluxo guiado passo a passo para cada jogador criar seu personagem em privado.
    - Atribuição aleatória e secreta de um dos "Segredos" criados pelo grupo.
    - Interface para preenchimento de informações básicas, background e definição de Objetivo.
    - Sistema de seleção de Vantagens e Desvantagens, com a lógica de que cada desvantagem libera um ponto para uma vantagem.
- **Sala de Jogo Interativa:**
    - Dashboard central com informações públicas: lista de personagens, estados ativos (indicados por cor), trilha de progresso visível, turno e cena atuais.
    - Sistema de narração cíclica, onde a responsabilidade de Narrador passa de um jogador para o outro a cada nova cena.
    - Ferramenta de Tarô que sorteia as quatro cartas narrativas (Verbo, Tema, Adjetivo, Emoção) no início de cada cena, visível para todos.
    - Ferramenta de rolagem de dados integrada.
- **Ficha de Personagem Dinâmica e Privada:**
    - Acesso exclusivo do jogador à sua própria ficha de personagem completa, contendo todos os detalhes secretos e públicos.
    - Cálculo automático dos pontos de Elementos com base nas Vantagens selecionadas.
    - Capacidade do jogador de modificar sua ficha, adicionando/removendo estados ou marcando progresso em sua Trilha.

### **4.0 Arquitetura de Sistema (Continuação)**

O sistema será implementado seguindo um paradigma cliente-servidor, utilizando uma arquitetura moderna baseada em Backend-as-a-Service (BaaS).

**4.1. Cliente (Frontend)**

- **Plataforma:** Web Application (Webapp).
- **Prioridade:** A arquitetura será desenvolvida com uma abordagem *Mobile First*, garantindo que a experiência de usuário seja otimizada para telas de smartphones, que é o caso de uso primário. A aplicação deve ser totalmente responsiva, permitindo o uso funcional em telas maiores (tablets, desktops), mas não como foco principal.
- **Responsabilidades:**
    - **Renderização da Interface do Usuário:** Apresentar todas as telas e componentes visuais de acordo com as diretrizes de UI/UX, mantendo a consistência estética e a atmosfera do jogo.
    - **Gestão de Estado Local:** Manter o estado da aplicação localmente (ex: informações do usuário logado, dados da campanha ativa) para evitar requisições desnecessárias e proporcionar uma experiência fluida.
    - **Comunicação com o Backend:** Enviar requisições para o Supabase para criar, ler, atualizar e deletar dados (operações CRUD), e realizar a autenticação do usuário.
    - **Subscrição de Eventos em Tempo Real:** Conectar-se aos canais de *Realtime* do Supabase para "escutar" por mudanças no estado do jogo (ex: um novo turno iniciado, um resultado de dado, uma mudança de estado em um personagem) e atualizar a interface instantaneamente sem a necessidade de intervenção do usuário (recarregar a página).
    - **Execução de Lógica "Sensível":** Processar a lógica que deve permanecer privada para o usuário, como a rolagem de dados em um Teste de Dificuldade, onde o cálculo final é feito no cliente antes de enviar apenas o resultado público para o backend.

**4.2. Servidor (Backend)**

- **Plataforma:** **Supabase**.
- **Tipo:** Backend-as-a-Service (BaaS). A utilização do Supabase abstrai a necessidade de gerenciar uma infraestrutura de servidor tradicional.
- **Componentes Principais Utilizados:**
    1. **Supabase Auth:** Será responsável por todo o ciclo de vida da autenticação e gestão de usuários. A princípio, o foco é um sistema de login simples (baseado em criação de conta própria na plataforma, sem necessidade de provedores OAuth como Google ou Facebook, a menos que decidido posteriormente).
    2. **Supabase Database (PostgreSQL):** Um banco de dados relacional PostgreSQL que servirá como a única fonte da verdade para todos os dados persistentes da aplicação, incluindo perfis de usuário, informações de campanha, fichas de personagem e os dados estáticos do jogo (listas de Vantagens, Desvantagens, Estados, Cartas de Tarô).
    3. **Supabase Realtime:** O coração da experiência interativa. Será usado para transmitir instantaneamente as mudanças de dados do banco para todos os clientes conectados e subscritos a um canal específico (ex: um canal para cada campanha ativa). Isso garante que ações de um jogador sejam refletidas em tempo real nas telas de todos os outros participantes.
    4. **Supabase Storage:** Utilizado para armazenar os recursos de mídia (assets) carregados pelos usuários, principalmente as fotos de perfil de jogador e as imagens dos personagens.
- **Responsabilidades:**
    - **Persistência de Dados:** Garantir o armazenamento seguro e consistente de todos os dados da aplicação.
    - **Servir Dados via API:** Expor uma API (gerada automaticamente pelo PostgREST do Supabase) que o cliente utiliza para fazer as operações CRUD.
    - **Garantir a Segurança e Permissões:** Esta é uma responsabilidade crítica do backend. As regras de **Row Level Security (RLS)** do PostgreSQL serão intensivamente utilizadas para implementar a lógica de visibilidade de dados. RLS garantirá que um usuário só possa ler os campos secretos de um personagem se ele for o proprietário, e só possa escrever/atualizar dados de uma campanha se ele for um membro participante, por exemplo. Isso torna o modelo de segurança robusto e centrado nos dados.
    - **Transmitir Mudanças:** Através do serviço Realtime, notificar os clientes conectados sobre quaisquer alterações relevantes nos dados da campanha em que estão jogando.

**4.3. Fluxo de Comunicação**

O fluxo de comunicação geral será da seguinte forma:

1. O **Cliente** realiza uma ação (ex: Jogador A adiciona o estado "Ferido" ao seu personagem).
2. O **Cliente** envia uma requisição `UPDATE` para a **API do Supabase**, alterando o registro do seu personagem no **Supabase Database**.
3. A política de **RLS** no banco de dados valida se o Jogador A tem permissão para realizar esta escrita.
4. Com a escrita confirmada, o serviço **Supabase Realtime** detecta a mudança na tabela `characters`.
5. O **Supabase Realtime** envia um evento para o canal da campanha, contendo a informação atualizada (o novo estado do personagem).
6. Todos os **Clientes** (do Jogador A, B, C, D) que estão subscritos a esse canal recebem o evento.
7. A interface de cada **Cliente** reage ao evento, atualizando a UI para refletir a mudança (ex: o nome do personagem do Jogador A muda de cor para todos).

Este modelo desacoplado e reativo é eficiente e ideal para a arquitetura de uma aplicação de tempo real como o Arcana Hub.

### **5.0 Tecnologias Adjacentes e Considerações**

Embora a arquitetura principal seja cliente-servidor com um webapp e Supabase, existem considerações sobre o ecossistema tecnológico que influenciarão o desenvolvimento.

**5.1. Framework do Frontend**

A escolha de um framework de frontend moderno é crucial para gerenciar a complexidade do estado da aplicação, a reatividade da interface e a componentização. As escolhas recomendadas seriam:

- **Vue.js (com Nuxt.js) ou React (com Next.js):** Ambos são ecossistemas maduros que oferecem excelente gerenciamento de estado, renderização reativa e integração facilitada com bibliotecas e serviços de terceiros, como o cliente JavaScript do Supabase. A escolha específica entre eles pode depender da preferência e experiência da equipe de desenvolvimento. O uso de um meta-framework (Nuxt/Next) é altamente recomendado para lidar com roteamento, renderização e organização do projeto de forma estruturada.
- **TypeScript:** É fortemente recomendado o uso de TypeScript em vez de JavaScript puro. A tipagem estática aumentará a robustez do código, facilitará a manutenção e reduzirá significativamente a probabilidade de bugs em tempo de execução, especialmente em uma aplicação com uma lógica de negócios tão detalhada.

**5.2. Hospedagem**

- **Frontend (Webapp):** A aplicação frontend pode ser hospedada em qualquer serviço moderno de hospedagem de sites estáticos/Jamstack, como Vercel, Netlify, ou AWS Amplify. Esses serviços oferecem integração contínua (CI/CD) de forma simples, performance global via CDN e escalabilidade automática.
- **Backend (Supabase):** O backend será hospedado na própria infraestrutura da Supabase Cloud. O plano gratuito é suficiente para o desenvolvimento inicial e para o uso por um grupo pequeno de amigos, conforme o escopo definido.

### **6.0 Riscos Arquiteturais e Estratégias de Mitigação**

1. **Risco: Latência na Sincronização em Tempo Real.**
    - **Descrição:** Embora o Supabase Realtime seja performático, a latência da rede do usuário ou configurações ineficientes podem causar atrasos perceptíveis na atualização do estado do jogo entre os clientes.
    - **Mitigação:**
        - Projetar a estrutura de dados de forma eficiente para minimizar o tamanho dos *payloads* de eventos.
        - Realizar testes em condições de rede variadas para entender os limites da experiência do usuário.
        - Implementar indicadores de feedback na UI (ex: spinners de carregamento, indicadores de "sincronizando...") para que o usuário entenda o que está acontecendo caso haja um atraso, evitando ações repetidas.
2. **Risco: Complexidade na Implementação das Regras de Segurança (RLS).**
    - **Descrição:** Uma política de Row Level Security mal configurada pode acidentalmente vazar informações secretas ou bloquear o acesso a dados legítimos, quebrando a funcionalidade principal do jogo.
    - **Mitigação:**
        - Dedicar uma fase de desenvolvimento exclusiva para a criação e teste exaustivo das políticas de RLS.
        - Adotar uma abordagem "negação por padrão", onde nenhuma informação é acessível a menos que uma política explicitamente a libere.
        - Criar um conjunto de testes automatizados que simulem diferentes usuários (Host, Jogador, estranho) tentando acessar diferentes tipos de dados para validar a lógica de permissões.
3. **Risco: Gerenciamento do Estado Offline/Reconexão.**
    - **Descrição:** A aplicação assume um cenário de jogo presencial, mas ainda pode haver quedas momentâneas de conexão (ex: usuário muda do Wi-Fi para o 4G). Lidar com a reconexão e a ressincronização do estado do jogo de forma transparente é um desafio.
    - **Mitigação:**
        - Utilizar os eventos de presença do próprio Supabase Realtime para detectar quando um usuário fica offline ou online, mostrando um indicador visual para os outros jogadores.
        - Ao se reconectar, o cliente deve ser projetado para requisitar o estado completo e mais atual da campanha ao servidor, garantindo que ele não fique "fora de sincronia" com o restante do grupo.
4. **Risco: Performance com Múltiplas Subscrições Realtime.**
    - **Descrição:** À medida que a aplicação cresce, múltiplas "escutas" em diferentes tabelas poderiam impactar a performance do cliente ou do backend.
    - **Mitigação:**
        - Limitar as subscrições Realtime apenas às tabelas que absolutamente precisam de atualização instantânea (`campaign_state`, `characters`). Tabelas estáticas (`vantagens`, `estados_base`) não necessitam de subscrição.
        - Estruturar os canais de forma granular (um canal por campanha) para que um cliente só receba eventos que sejam relevantes para ele.

### **7.0 Conclusão**

A arquitetura proposta para o Arcana Hub é moderna, escalável e robusta, projetada especificamente para atender aos requisitos únicos do projeto. A escolha de uma stack baseada em um webapp e Supabase oferece uma base sólida para o desenvolvimento rápido, ao mesmo tempo em que fornece as ferramentas poderosas necessárias para lidar com os principais desafios: a sincronização em tempo real e a segurança da informação assimétrica. Os princípios de design e as estratégias de mitigação de risco apresentadas neste documento servirão como um guia para garantir que o produto final seja fiel à visão de criar uma experiência de RPG digital verdadeiramente imersiva, misteriosa e colaborativa.