# Diretrizes de Interface e Experiência do Usuário (UI/UX)

### **1.0 Introdução**

Este documento finaliza o ciclo de planejamento ao traduzir a arquitetura lógica e os fluxos de usuário em um conjunto de diretrizes para o design da interface (UI) e da experiência do usuário (UX). O objetivo aqui não é criar um design system rígido, mas sim estabelecer os princípios, a atmosfera e a filosofia de interação que garantirão que o produto final seja coeso, imersivo e, acima de tudo, agradável de usar. A interface do Arcana Hub é uma personagem por si só: ela é o narrador silencioso, o guardião dos segredos e a mesa onde o jogo acontece. Seu design deve refletir essa importância.

### **2.0 Filosofia de Design: "Janela para a Alma do Jogo"**

A experiência do usuário deve ser guiada por três conceitos centrais:

1. **Clareza e Foco:** Em cada momento do jogo, a interface deve apresentar ao usuário apenas a informação e as ações que são relevantes para aquele contexto. Durante a Criação Colaborativa, o foco está na tarefa designada. Durante um Teste de Dificuldade, o foco é a rolagem. Durante a narração, o Dashboard é rei. A UI deve ativamente remover distrações e guiar a atenção do jogador para o que importa.
2. **Mistério e Revelação:** O design deve espelhar a mecânica de jogo. Informações secretas não devem apenas ser "ocultadas", mas sua ausência deve ser sentida. Áreas da UI que representam conhecimento oculto sobre outros jogadores podem ter um tratamento visual que instiga a curiosidade. O design deve criar momentos de "revelação" visual, como a exibição dos Parâmetros do Mundo, que devem ser tratados com impacto e transições deliberadas.
3. **Sofisticação Esotérica:** A direção visual deve fugir de clichés de "fantasia medieval genérica". A inspiração é o misticismo do tarô, a elegância de livros antigos e a clareza de aplicações modernas. O sentimento deve ser o de estar manuseando uma ferramenta arcana, poderosa e bem-cuidada, não um simples formulário digital.

---

### **3.0 Diretrizes Visuais**

**3.1. Paleta de Cores:**

- **Fundo Principal:** Pretos e cinzas muito escuros (ex: `#121212`, `#1A1A1A`). Isso cria um ambiente de foco, permite que os elementos de primeiro plano se destaquem e evoca uma atmosfera noturna ou de mistério.
- **Cor Primária/Ação:** Um laranja/âmbar quente e vibrante (ex: `#FFA500`, `#E69500`). Esta cor deve ser usada para os botões principais ("Iniciar Campanha", "Rolar", "Confirmar"), links e elementos interativos importantes. Ela representa ação, energia e foco.
- **Cor Secundária/Apoio:** Cinzas médios e escuros (ex: `#333333`, `#4F4F4F`). Usados para contêineres, painéis secundários e bordas, criando hierarquia visual sem competir com a cor primária.
- **Cores de Ênfase e Estado:**
    - **Informação/Positivo:** Um branco-osso ou marfim suave (ex: `#FDF6E3`), em vez de branco puro, para tipografia e ícones.
    - **Estado Moderado:** Amarelo (`#FFC700`). Usado para textos e indicadores de estados moderados.
    - **Estado Grave:** Vermelho (`#E53935`). Usado para textos e indicadores de estados graves.
    - **Elementos:** Cada elemento deve ter uma cor associada, sutil, usada principalmente nos ícones: Fogo (laranja/vermelho), Água (azul), Ar (cinza claro/branco), Terra (verde musgo/marrom).

**3.2. Tipografia:**

- **Títulos e Cabeçalhos:** Uma fonte serifada elegante e com personalidade (ex: Cormorant Garamond, Cinzel). Ela deve evocar a sensação de um texto antigo ou um grimório, mas ainda assim ser altamente legível.
- **Corpo de Texto e UI:** Uma fonte sans-serif limpa e moderna, mas com um toque humanista (ex: Lato, Source Sans Pro). A legibilidade em telas pequenas é a prioridade máxima aqui. O uso de pesos diferentes (Regular, Bold) criará a hierarquia necessária.

**3.3. Iconografia:**

- Os ícones (elementos, dados, ações) devem ser estilizados de forma minimalista, com linhas finas e um toque esotérico ou de "runas". Devem parecer gravados ou desenhados à mão, em vez de ícones de sistema genéricos.

**3.4. Layout e Espaçamento:**

- O design deve ser arejado, com amplo espaço em branco (neste caso, "espaço preto") ao redor dos elementos. Isso melhora a legibilidade e transmite uma sensação de calma e controle.
- Utilizar um layout baseado em cartões (`cards`) para agrupar informações relacionadas (ex: ficha de um personagem no Dashboard, carta do Tarô, notificação de teste). Esses cartões teriam um fundo de cinza-escuro e talvez uma borda sutil na cor primária para indicar interatividade ao passar o mouse.

---

### **4.0 Princípios de Interação (UX)**

**4.1. Feedback e Animação:**

- As interações devem ter feedback visual imediato. Botões devem ter um estado de `:hover` e um `:active` (pressionado) distintos, talvez com um brilho sutil ou mudança de cor.
- As animações devem ser rápidas e com propósito, não gratuitas.
    - **Entrada de Elementos:** Quando um painel ou modal aparece (ex: tela de rolagem de dados), ele pode surgir com uma transição suave de `fade-in` e `scale-up`.
    - **Transições de Estado:** A mudança de um estado para outro (ex: Sala de Espera para Criação) deve ser uma transição de tela inteira, indicando uma mudança de "capítulo".
    - **Rolagem de Dados:** Esta é a animação mais importante. Os dados devem aparecer e "rolar" fisicamente na tela, aumentando a tensão e a satisfação do resultado.
    - **Eventos em Tempo Real:** Quando uma atualização chega via Realtime (ex: um colega passa o turno), o elemento correspondente na UI deve piscar ou destacar-se brevemente para chamar a atenção para a mudança.

**4.2. Clareza na Ação:**

- Os textos dos botões e das ações devem ser inequívocos. "Confirmar Segredo" é melhor do que "Ok". "Propor Teste de Ar" é melhor do que "Submeter".
- Quando uma ação é destrutiva ou irreversível (ex: "Sair da Partida", "Remover Jogador"), um modal de confirmação é obrigatório.

**4.3. Design Responsivo Mobile-First:**

- A experiência deve ser projetada primariamente para uma tela vertical de smartphone. As ações mais comuns (rolar dados, passar turno) devem estar em áreas de fácil alcance do polegar (parte inferior da tela).
- A navegação principal (ex: acesso à ficha completa, sair da partida) pode ser acomodada em uma barra lateral colapsável, para não poluir a tela principal do jogo.
- A legibilidade em telas pequenas é um requisito não-negociável. O tamanho da fonte e o contraste devem ser adequados.

**4.4. Acessibilidade:**

- Garantir um contraste suficiente entre texto e fundo, conforme as diretrizes do WCAG.
- Todas as imagens e ícones interativos devem ter atributos `alt` e `aria-label` para leitores de tela.
- A cor não deve ser o *único* meio de transmitir informação crítica (ex: além de vermelho para estado grave, usar um ícone ou um texto sublinhado).