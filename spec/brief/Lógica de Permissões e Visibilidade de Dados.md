# Lógica de Permissões e Visibilidade de Dados

### **1.0 Introdução**

Este documento é, possivelmente, o mais crítico para a execução bem-sucedida da visão do projeto Arcana Hub. Ele detalha a arquitetura de segurança e permissões, com foco na implementação da regra de negócio central: a informação assimétrica e a proteção dos segredos dos personagens. A estratégia descrita aqui utiliza o sistema de Row Level Security (RLS) do PostgreSQL, uma funcionalidade nativa e poderosa do Supabase. O RLS permite a criação de políticas de acesso complexas que são aplicadas diretamente no banco de dados, tornando a camada de segurança robusta, centralizada e independente da lógica do cliente.

### **2.0 Princípio Fundamental de Segurança: Negação por Padrão**

Para todas as tabelas contendo dados dinâmicos e sensíveis, a regra de ouro será "negação por padrão". Isso significa que, por padrão, nenhum usuário pode ler ou escrever em qualquer linha. O acesso só é concedido se uma ou mais políticas de RLS explicitamente o permitirem para aquele usuário e aquela operação específica (SELECT, INSERT, UPDATE, DELETE). Esta abordagem minimiza drasticamente a chance de vazamento de dados acidental. O RLS deve ser habilitado em todas as tabelas listadas abaixo.

### **3.0 Definição de Papéis e Funções Auxiliares**

Para simplificar a escrita das políticas de RLS, criaremos algumas funções auxiliares no PostgreSQL:

1. **`auth.uid()`**: Função nativa do Supabase que retorna o UUID do usuário autenticado que está realizando a requisição.
2. **`is_campaign_member(campaign_id UUID)`**: Uma função SQL personalizada que retornará `TRUE` se o `auth.uid()` estiver presente na tabela `campaign_players` para a `campaign_id` fornecida.
3. **`is_campaign_host(campaign_id UUID)`**: Uma função SQL personalizada que retornará `TRUE` se o `auth.uid()` corresponder ao campo `host_user_id` na tabela `campaigns` para a `campaign_id` fornecida.
4. **`is_character_owner(character_id UUID)`**: Uma função SQL personalizada que retornará `TRUE` se o `auth.uid()` corresponder ao campo `user_id` na tabela `characters` para a `character_id` fornecida.

---

### **4.0 Matriz de Permissões por Tabela**

A seguir, a decomposição das regras de acesso para cada tabela crítica.

**4.1. Tabela `users`**

- **Permissões:**
    - **SELECT:** Um usuário autenticado pode ver as informações de perfil (`username`, `avatar_url`) de qualquer outro usuário. Essas são informações públicas dentro da aplicação.
    - **INSERT:** Controlado pelo sistema de Auth do Supabase (via triggers).
    - **UPDATE:** Um usuário só pode atualizar a sua própria linha (onde `id = auth.uid()`).
- **Exemplo de Política (UPDATE):**
    
    ```sql
    CREATE POLICY "Users can update their own profile."
    ON users FOR UPDATE
    USING (id = auth.uid());
    
    ```
    

**4.2. Tabela `campaigns`**

- **Permissões:**
    - **SELECT:** Um usuário só pode ler as informações de uma campanha se ele for um membro daquela campanha (verificado via `is_campaign_member(id)`).
    - **INSERT:** Qualquer usuário autenticado pode criar uma nova campanha. A política verificará se o `host_user_id` da nova linha é o `auth.uid()` do criador.
    - **UPDATE:** Apenas o Host da campanha (`is_campaign_host(id)`) pode alterar os dados gerais da campanha (ex: status, nome).
- **Exemplo de Política (SELECT):**
    
    ```sql
    CREATE POLICY "Campaign members can view their own campaigns."
    ON campaigns FOR SELECT
    USING (is_campaign_member(id));
    
    ```
    

**4.3. Tabela `campaign_players`**

- **Permissões:**
    - **SELECT:** Se você é membro de uma campanha, pode ver a lista de todos os outros membros daquela mesma campanha.
    - **INSERT:** Um usuário pode se inserir na lista de jogadores de uma campanha se o convite for válido (a lógica pode estar na aplicação ou numa função do DB).
    - **DELETE:** Um jogador pode se remover de uma campanha, ou o Host pode remover outros jogadores.
- **Exemplo de Política (DELETE):**
    
    ```sql
    CREATE POLICY "Players can leave campaigns, and hosts can remove players."
    ON campaign_players FOR DELETE
    USING ((user_id = auth.uid()) OR (is_campaign_host(campaign_id)));
    
    ```
    

**4.4. Tabela `characters` (A Tabela Mais Crítica)**
Esta tabela exige políticas de acesso refinadas, a nível de coluna, para proteger os dados secretos.

- **Lógica de Acesso:**
    1. O **Dono do Personagem** pode ler e escrever em **todas** as colunas de seu personagem.
    2. Um **Membro da Campanha** (que não é o dono) pode ler apenas as **colunas públicas** do personagem.
- **Implementação:** A forma mais robusta de implementar isso no PostgreSQL é usando duas views separadas, cada uma com sua própria política de RLS.
    - **`public_characters` (View):** Uma view que expõe apenas as colunas públicas (`id`, `user_id`, `campaign_id`, `name`, `image_url`, `progress_track`).
    - **`secret_characters` (View):** Uma view que expõe as colunas secretas (`backstory`, `secret`, `objective`). O acesso a Vantagens/Desvantagens (via tabelas de junção) também será restrito.
- **Políticas Detalhadas:**
    - **SELECT em `characters`:**
        - **Política 1: "Donos podem ver todos os dados de seus personagens."**
            - Concede acesso `SELECT` a todas as colunas da tabela `characters` se `user_id = auth.uid()`.
        - **Política 2: "Membros da campanha podem ver os dados públicos de outros personagens."**
            - Esta é a parte mais complexa. A maneira mais limpa de lidar com isso é forçar o cliente a buscar de `public_characters` quando quiser os dados de outros. A política na tabela `characters` principal pode simplesmente negar acesso a não-donos. Alternativamente, usar o recurso de RLS a nível de coluna do PostgreSQL, se o Supabase o expuser de forma conveniente. Vamos optar pelo modelo de views por ser mais explícito.
    - **UPDATE em `characters`:**
        - **Política 1: "Apenas o dono do personagem pode atualizar sua ficha."**
            - Concede acesso `UPDATE` se `user_id = auth.uid()`.
- **Modelo com Views (Recomendado):**
    1. Habilite RLS na tabela `characters`.
    2. Crie a política de `SELECT` na tabela base `characters`:
        
        ```sql
        CREATE POLICY "Owners can see their own characters."
        ON characters FOR SELECT
        USING (user_id = auth.uid());
        
        ```
        
    3. Crie a `public_characters` VIEW.
    4. Crie uma nova política de `SELECT` para esta VIEW:
        
        ```sql
        CREATE POLICY "Campaign members can view public character data."
        ON public_characters FOR SELECT
        USING (is_campaign_member(campaign_id));
        
        ```
        
    5. O cliente frontend agora tem duas fontes para buscar dados de personagem: a tabela `characters` para a ficha do próprio usuário, e a view `public_characters` para ver o resumo dos outros.

**4.5. Tabelas de Junção `character_advantages` e `character_disadvantages`**

- **Lógica de Acesso:** A lista de vantagens/desvantagens de um personagem é **secreta**.
- **Permissões:**
    - **SELECT:** Apenas o dono do personagem (`is_character_owner(character_id)`) pode ler as linhas associadas ao seu personagem.
    - **INSERT / DELETE:** Apenas o dono do personagem pode adicionar ou remover vantagens/desvantagens.

**4.6. Tabela `active_states`**

- **Lógica de Acesso:** Os estados ativos de um personagem são **públicos**.
- **Permissões:**
    - **SELECT:** Qualquer membro da campanha (`is_campaign_member(...)`) pode ler os estados ativos de qualquer personagem daquela campanha.
    - **INSERT / DELETE:** Apenas o dono do personagem (`is_character_owner(character_id)`) pode adicionar ou remover estados de sua própria ficha.

---

### **5.0 Conclusão**

A estratégia de permissões delineada neste documento forma uma fortaleza em torno dos dados do usuário e do jogo. Ao delegar a lógica de segurança para o banco de dados via RLS e funções auxiliares, a aplicação se torna inerentemente mais segura. O cliente frontend não precisa ter conhecimento complexo sobre as regras de permissão; ele simplesmente requisita os dados, e o backend (Supabase/PostgreSQL) garante que apenas a informação permitida seja retornada. Este modelo protege a integridade da experiência de jogo do Arcana RPG, garantindo que os segredos permaneçam seguros e que o mistério seja uma parte fundamental da jornada do jogador.