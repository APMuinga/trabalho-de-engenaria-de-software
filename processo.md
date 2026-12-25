# processo.md — Acordo de trabalho do grupo

Este documento é o acordo de trabalho da equipa para o projeto integrador **Caderneta Digital do Coordenador de Turno** (Engenharia de Software I — Lab #02, ISPTEC, Licenciatura em Engenharia Informática, 2026/2027). Reúne os resultados da Parte I do laboratório (atividades 1 a 8) e as regras que o grupo segue durante o projeto, de acordo com os guias oficiais: Manifesto para o Desenvolvimento Ágil de Software, The Scrum Guide 2020, The Kanban Guide 2020, The Kanban Guide for Scrum Teams e GitHub Docs.

O documento é revisto sempre que necessário e, em especial, na retrospetiva de cada sprint (ver secção «Desafio a vigiar»).

## 1. Valores do grupo (Atividade 1)

| Valor do Manifesto Ágil | Decisão concreta do grupo | O que continua a ter valor (lado direito do valor) |
| --- | --- | --- |
| **Indivíduos e interações mais que processos e ferramentas** | Combinamos o trabalho em conversas curtas e frequentes (reunião diária escrita e grupo de WhatsApp) e decidimos em conjunto; as ferramentas (Git, GitHub Projects) foram escolhidas para apoiar a equipa e não para a substituir. | Os processos e as ferramentas continuam a ter valor: seguimos o Scrum e o Kanban e usamos o GitHub Projects e o Git para tornar o trabalho visível e consistente. |
| **Software funcional mais que documentação abrangente** | Cada sprint termina com uma versão funcional e demonstrável ao coordenador de turno; a documentação (README, processo.md, sprints/sprint-N.md) é curta e atualizada à medida que o produto avança, em vez de ser escrita toda antes de existir software. | A documentação continua a ter valor: o manual do utilizador, o relatório de testes, o registo das sprints e o relatório final são entregáveis obrigatórios e sustentam a defesa individual. |
| **Colaboração com o cliente mais que negociação de contratos** | Em cada Sprint Review mostramos o incremento ao coordenador de turno (cliente) e registamos o retorno recebido; as dúvidas sobre pedidos são colocadas por escrito ao cliente, com contexto. | A negociação de contratos continua a ter valor: o produto mínimo obrigatório (cinco módulos) e o prazo de entrega são compromissos fixos que o grupo respeita. |
| **Responder a mudanças mais que seguir um plano** | O Product Backlog é revisto em cada Sprint Review e o plano do dia é ajustado nas reuniões diárias; pedidos novos ou alterações são priorizados pelo Product Owner para as sprints seguintes. | Seguir um plano continua a ter valor: cada sprint tem um objetivo e um Sprint Backlog que dão direção ao trabalho e permitem medir o progresso. |

O Manifesto Ágil reconhece que os itens à direita têm valor, mas valoriza mais os itens à esquerda. O grupo aplica esta ideia à Caderneta Digital do seguinte modo: as pessoas e a comunicação com o coordenador de turno estão no centro do processo; o que conta como progresso é software a funcionar, demonstrado em cada revisão; o âmbito mínimo e o prazo são respeitados, mas a forma de lá chegar (prioridades, tarefas, plano) ajusta-se ao que aprendemos em cada sprint. Os processos, a documentação, os compromissos e o plano não são dispensados: são mantidos no nível necessário para dar visibilidade e confiança ao trabalho.

## 2. Equipa (Atividade 2)

| Membro | Responsabilidade (Scrum Guide 2020) | Tarefas principais no projeto |
| --- | --- | --- |
| **Membro 1** | Product Owner | Representar as necessidades do coordenador de turno e maximizar o valor do produto; identificar atores, perfis e necessidades; escrever e ordenar histórias de utilizador e critérios de aceitação; validar o incremento; coordenar o relatório final. Lidera o módulo **Utilizadores e acesso**. |
| **Membro 2** | Scrum Master | Ajudar a equipa a aplicar o Scrum e a melhorar a forma de trabalhar; facilitar o planeamento, as reuniões diárias, a revisão e a retrospetiva; configurar e manter o GitHub Projects (colunas, iterações, vistas), o repositório, o README e as evidências; recolher os dados do quadro; remover impedimentos e promover a comunicação. Lidera o módulo **Gestão administrativa** (turnos, cursos, classes e turmas). |
| **Membro 3** | Developer — Interface e Experiência | Desenhar e implementar a interface web responsiva e acessível; páginas, navegação, formulários e mensagens de validação; assegurar contraste, etiquetas, navegação por teclado e adaptação a computador e telemóvel; testar e corrigir problemas visuais. Lidera o módulo **Alunos e interface**. |
| **Membro 4** | Developer — Lógica e Dados | Desenhar a estrutura de dados e as relações (utilizadores, turmas, alunos, ocorrências, medidas); implementar a autenticação e o controlo de acesso com o Membro 1; lógica de ocorrências (vários alunos, testemunhas, intervenientes), medidas e histórico individual; criar e executar testes de lógica. Lidera o módulo **Ocorrências e histórico**. |

**Identificação dos integrantes** (a completar pelo grupo):

| Integrante | Nome completo | Conta GitHub |
| --- | --- | --- |
| Membro 1 — Product Owner | _(a preencher)_ | _(a preencher)_ |
| Membro 2 — Scrum Master | _(a preencher)_ | _(a preencher)_ |
| Membro 3 — Developer (Interface e Experiência) | _(a preencher)_ | _(a preencher)_ |
| Membro 4 — Developer (Lógica e Dados) | _(a preencher)_ | _(a preencher)_ |

O Scrum Guide 2020 deixou de falar em «papéis» e passou a falar em **responsabilidades** (*accountabilities*): Product Owner, Scrum Master e Developers, todos dentro de um único Scrum Team. O grupo adota esta terminologia porque é mais precisa: não existem «chefes» nem caixas separadas, existem focos de prestação de contas. O Product Owner responde por maximizar o valor do produto e por gerir e ordenar o Product Backlog; o Scrum Master responde por estabelecer o Scrum tal como o Guia o define, facilitando os eventos e ajudando a remover impedimentos; os Developers respondem por criar o Incremento que cumpre a Definição de Pronto. As responsabilidades indicam foco, não impedem ninguém de colaborar nas restantes tarefas: tal como previsto na divisão de responsabilidades do grupo, todos participam na análise, modelação, programação, testes, integração e documentação, e cada membro deve conseguir explicar sozinho o trabalho que realizou.

## 3. Eventos (Atividade 3)

As sprints do projeto duram **4 dias reais**, equivalentes a **2 semanas simuladas** (cada semana simulada corresponde a 2 dias reais), num total de 5 sprints e 10 semanas simuladas:

| Sprint | Semanas simuladas | Datas (2026) |
| --- | --- | --- |
| Sprint 1 | 1 e 2 | 24 a 27 de novembro |
| Sprint 2 | 3 e 4 | 28 de novembro a 1 de dezembro |
| Sprint 3 | 5 e 6 | 2 a 5 de dezembro |
| Sprint 4 | 7 e 8 | 6 a 9 de dezembro |
| Sprint 5 | 9 e 10 | 10 a 13 de dezembro (entrega até 13/12, 23h59) |

| Evento | Propósito | Quem participa | Duração máxima no Guia (sprint de 1 mês) | Duração escolhida (sprint de 4 dias) | O que sai do evento |
| --- | --- | --- | --- | --- | --- |
| **Sprint** | Converter o trabalho em incremento de valor, num período fixo e previsível | Todo o Scrum Team; o coordenador de turno participa na revisão | 1 mês | 4 dias reais (2 semanas simuladas) | Incremento funcional demonstrável que cumpre a Definição de Pronto; etiqueta Git `sprint-N` no último commit |
| **Planeamento da Sprint** (*Sprint Planning*) | Definir o porquê (objetivo), o quê (itens escolhidos) e o como (plano) | Product Owner (convidado); Scrum Master (facilita); Developers | 8 horas | 2 horas (Dia 1) | Objetivo da Sprint, Sprint Backlog e plano registados em `sprints/sprint-N.md` |
| **Reunião diária** (*Daily Scrum*) | Inspecionar o progresso e adaptar o Sprint Backlog; planear as próximas 24 horas | Developers (o Scrum Master assegura que acontece; o Product Owner participa se trabalhar em itens do Sprint Backlog) | 15 minutos | 15 minutos, por escrito (3 linhas por membro: o que fiz, o que vou fazer, impedimentos) | Registo do dia no ficheiro da sprint e ajuste do quadro |
| **Revisão da Sprint** (*Sprint Review*) | Inspecionar o incremento com os stakeholders e adaptar o Product Backlog | Scrum Team e coordenador de turno (cliente) | 4 horas | 1 hora (Dia 4) | Retorno do cliente registado; Product Backlog revisto; decisão sobre o que fazer a seguir |
| **Retrospectiva da Sprint** | Planear formas de aumentar a qualidade e a eficácia da equipa | Scrum Master (facilita); Developers e Product Owner | 3 horas | 1 hora (Dia 4, na mesma sessão da revisão) | Ações de melhoria com responsável e prazo; revisão da secção «Desafio a vigiar» |

**Justificação das durações e adaptações.** O Scrum Guide 2020 indica durações máximas para uma sprint de um mês e esclarece que, para sprints mais curtas, os eventos são normalmente mais curtos. Como as nossas sprints duram 4 dias reais, reduzimos proporcionalmente o planeamento para 2 horas e a revisão e a retrospetiva para 1 hora cada. A reunião diária mantém o limite de 15 minutos, mas é feita **por escrito** (três linhas por membro no ficheiro `sprints/sprint-N.md`, registadas no próprio dia): a equipa não tem um horário comum todos os dias e o registo escrito deixa evidência no repositório. A revisão e a retrospetiva realizam-se na mesma sessão do último dia — adaptação prevista para a simulação pedagógica do laboratório — mas cada uma cumpre o seu propósito: na revisão mostra-se o incremento ao cliente e recolhe-se retorno; na retrospetiva olha-se para o processo e definem-se melhorias. O planeamento acontece no primeiro dia da sprint e a revisão no último.

## 4. Objectivo do Produto e Definição de Pronto (Atividade 4)

### Objectivo do Produto
Disponibilizar ao coordenador de turno uma aplicação web funcional, responsiva e acessível que centralize a gestão de turmas e alunos, o registo de ocorrências escolares com vários alunos associados, o registo e acompanhamento das medidas aplicadas e a consulta do histórico individual de cada aluno, com acesso protegido por palavra-passe e perfil, a funcionar localmente a partir do repositório e, se possível, publicada online.

### Objectivo da Sprint 1
No fim da Sprint 1, o coordenador de turno consegue iniciar sessão na aplicação com o seu perfil e consultar o painel com dados fictícios, estando concluídos o repositório e o quadro, o documento de requisitos e o diagrama de casos de uso, o modelo de dados, a autenticação com controlo de acesso por perfil e a base da interface responsiva e acessível.

### Definição de Pronto
Um item só passa para **Concluído** quando:
- [ ] O código foi integrado no ramo `main` através de um Pull Request revisto e aprovado por outro membro;
- [ ] A funcionalidade funciona localmente, seguindo as instruções do README;
- [ ] Os critérios de aceitação da issue foram verificados;
- [ ] Os testes aplicáveis (manuais e/ou automáticos) foram executados e passaram;
- [ ] A interface foi verificada no computador e no telemóvel, com contraste suficiente, etiquetas claras, navegação por teclado e mensagens de erro que explicam como corrigir o problema;
- [ ] Todos os dados usados são fictícios (Lei n.º 22/11);
- [ ] A documentação ou evidência necessária foi atualizada (README, manual, processo, registo da sprint);
- [ ] A issue foi movida para «Concluído» no quadro e a evidência ficou registada.

**Artefactos e compromissos.** Segundo o Scrum Guide 2020, cada artefacto tem um compromisso associado: o **Product Backlog** tem o **Objectivo do Produto** (*Product Goal*), que dá direção e foco ao que a equipa constrói; o **Sprint Backlog** tem o **Objectivo da Sprint** (*Sprint Goal*), que dá coerência aos itens escolhidos para a sprint; o **Incremento** tem a **Definição de Pronto** (*Definition of Done*), que garante que o trabalho cumpre os padrões de qualidade acordados. Se, no fim da sprint, um item não cumprir a Definição de Pronto, **não é considerado parte do Incremento**: não conta como concluído, não é apresentado como feito na revisão e regressa ao Product Backlog para ser reavaliado e repriorizado pelo Product Owner com a equipa. No quadro, o item não chega à coluna «Concluído».

## 5. Regras do quadro (Atividade 5)

O quadro Kanban do grupo vive no **GitHub Projects** do repositório. As três práticas do Kanban (The Kanban Guide 2020) aparecem no quadro do seguinte modo:

| Prática do Kanban | Como aparece no nosso quadro |
| --- | --- |
| **Visualizar o fluxo de trabalho** (e tornar as políticas explícitas) | O quadro tem as colunas *Product Backlog*, *A fazer*, *Em curso*, *Em revisão* e *Concluído*; cada issue mostra responsável, sprint (campo de iteração) e etiquetas, e as políticas de passagem entre colunas estão definidas abaixo. |
| **Limitar o trabalho em curso (WIP)** | A coluna *Em curso* tem um limite máximo de **4 itens** (um por membro); um novo item só entra quando há vaga. |
| **Gerir o fluxo** (medir e otimizar) | O GitHub Projects mostra a idade dos itens; no fim de cada sprint calculam-se as quatro medidas de fluxo (ver secção 8) e analisam-se na retrospetiva para decidir melhorias. |

### Colunas e regras de passagem

| Coluna | O que significa | Política |
| --- | --- | --- |
| **Product Backlog** (vista «Lista do produto») | Todos os itens de trabalho ordenados por valor | Entra qualquer pedido ou tarefa; só sai quando é selecionado para uma sprint |
| **A fazer** (Sprint Backlog) | Itens escolhidos para a sprint atual | Itens com objetivo de sprint, responsável e critérios de aceitação claros |
| **Em curso** | Item a ser implementado | Limite máximo: 4 itens; só entra com responsável definido e vaga livre |
| **Em revisão** | Pull Request aberto, à espera de revisão | A issue está ligada ao PR (`Closes #n`); a revisão é feita por outro membro e tem prioridade sobre novo trabalho |
| **Concluído** | Item que cumpre a Definição de Pronto | Só entra depois do merge na `main` e da verificação dos critérios de aceitação |

O campo de **iteração** (*Iteration*) tem as cinco sprints com as respetivas datas; o quadro tem ainda as vistas **«Lista do produto»** (Product Backlog ordenado) e **«Sprint actual»** (itens da sprint em curso).

**Justificação do limite da coluna «Em curso».** O limite de 4 itens corresponde a um item por membro da equipa. Com quatro pessoas, permitir mais do que um item em curso por pessoa multiplica a multitarefa, aumenta o tempo de espera e atrasa a entrega; com um limite de 4, cada membro concentra-se num item, os bloqueios ficam visíveis mais cedo e o tempo de ciclo encurta. Quando um item sai de «Em curso», o membro «puxa» o item seguinte do Sprint Backlog. A coluna «Em revisão» não tem limite próprio, mas as revisões são tratadas com prioridade para evitar acumulação de trabalho à espera.

**Imagem do quadro.** _(A acrescentar depois de o quadro ser criado: captura do GitHub Projects em `docs/quadro-kanban.png`.)_

## 6. Desafio a vigiar (Atividade 6)

**Referência:** Ahmad, M. O.; Markkula, J.; Oivo, M. «Kanban in software development: A systematic literature review». In *39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA)*. IEEE, 2013.

A revisão sistemática da literatura de Ahmad, Markkula e Oivo (2013) analisa os relatos de utilização de Kanban no desenvolvimento de software e identifica benefícios e desafios. **Dois benefícios** relatados: (1) a maior visibilidade do fluxo de trabalho e do estado de cada item, que facilita a comunicação e a identificação de bloqueios; (2) a limitação do trabalho em curso, que reduz a multitarefa e o tempo de ciclo e ajuda a entregar mais cedo e com melhor qualidade. **Dois desafios** relatados: (1) a evidência empírica ainda é limitada — predominam relatos de experiência e estudos de caso, o que dificulta a generalização dos resultados e a comparação entre contextos; (2) aplicar e manter os limites de trabalho em curso é difícil na prática, sobretudo quando há multitarefa, pressão externa ou prioridades que mudam, exigindo disciplina e apoio da organização.

**Desafio que esperamos enfrentar e como o reduzir.** Escolhemos o segundo: **a dificuldade em aplicar e manter os limites de trabalho em curso**. Num projeto académico com prazos curtos e várias disciplinas em paralelo, é tentador começar vários itens ao mesmo tempo e deixar o limite de lado. Para o reduzir, o grupo compromete-se a: fixar o limite de 4 itens na coluna «Em curso» e só puxar novo trabalho quando há vaga; afixar no quadro um responsável para cada item em curso; sinalizar os bloqueios com a etiqueta `bloqueado` e referi-los na reunião diária; lembrar o limite na revisão diária do quadro; e avaliar na retrospetiva de cada sprint o trabalho em curso máximo atingido e a idade dos itens, ajustando o limite se necessário.

Esta secção é revista em **todas** as retrospetivas das sprints.

## 7. Como combinamos o Scrum e o Kanban (Atividade 7)

| Dimensão | Scrum | Kanban |
| --- | --- | --- |
| **Ritmo das entregas** | Cadência fixa: sprints de duração constante, com um incremento potencialmente entregável no fim de cada sprint | Fluxo contínuo: um item é entregue logo que fica pronto, sem ciclos fixos de entrega |
| **Responsabilidades** | Define três responsabilidades: Product Owner, Scrum Master e Developers | Não define responsabilidades nem papéis; o foco está no fluxo de trabalho e nas políticas acordadas para o quadro |
| **Mudanças a meio do ciclo** | O âmbito da sprint é protegido pelo Objectivo da Sprint; mudanças são negociadas com o Product Owner e ajustadas no Sprint Backlog sem comprometer o objetivo | As mudanças podem entrar a qualquer momento, desde que respeitem o limite de trabalho em curso e as políticas do fluxo |
| **Medidas usadas** | Progresso face ao Objectivo da Sprint e ao Sprint Backlog; valor entregue no fim de cada sprint | Trabalho em curso, débito (*throughput*), idade do item e tempo de ciclo |

**Combinação adotada pelo grupo.** Usamos o Scrum para dar **cadência e estrutura** ao trabalho: sprints de 4 dias com objetivo próprio, planeamento no primeiro dia, reunião diária, revisão com o cliente e retrospetiva no último dia, com as responsabilidades definidas. Usamos o Kanban para tornar o fluxo **visível e controlado** dentro de cada sprint: o quadro no GitHub Projects mostra as colunas do fluxo, o limite de 4 itens em «Em curso» impede a multitarefa e as medidas de fluxo (trabalho em curso máximo, débito, idade do item mais antigo e tempo de ciclo) são calculadas no fim de cada sprint e analisadas na retrospetiva, tal como prevê o *The Kanban Guide for Scrum Teams*. Na prática, o campo de iteração do quadro marca a sprint de cada item, as reuniões diárias servem para olhar para o quadro e ajustar o plano do dia, e as decisões de melhoria saem da retrospetiva com base nas medidas. Se um pedido urgente tiver de entrar durante a sprint, o Product Owner decide com a equipa, o limite de trabalho em curso é respeitado e o Objectivo da Sprint não é posto em causa.

### Ferramentas

| Ferramenta | Para que serve | Uso no projeto |
| --- | --- | --- |
| **Git e GitHub** | Controlo de versões, ramos, Pull Requests e revisão de código | Obrigatório: cada tarefa tem ramo e Pull Request revisto por outro membro antes de entrar na `main` |
| **GitHub Projects** | Quadro Kanban, campo de iteração, vistas e etiquetas | Obrigatório: colunas do fluxo, iteração com as cinco sprints, vistas «Lista do produto» e «Sprint actual», etiquetas `sprint-N` e `bloqueado` |
| **WhatsApp** | Comunicação rápida da equipa e colocação de dúvidas ao cliente | Grupo do projeto; dúvidas ao coordenador de turno são enviadas com fotografia ou captura de ecrã e contexto |
| **Qoder** | Assistente de inteligência artificial | Apoio à implementação do frontend (HTML, CSS e JavaScript), revisão de código, testes e redação de documentação; as respostas são verificadas nas fontes oficiais (secção 9) |
| **Node.js** | Execução dos testes automáticos `tests/frontend-smoke.js` | Opcional para usar a aplicação; necessário apenas para correr os testes automáticos |
| **Vercel** (a decidir) | Publicação online da aplicação | Só se o grupo decidir publicar; nesse caso, a versão publicada é atualizada em cada sprint |

## 8. Organização das sprints e fluxo no GitHub

| Sprint | Semanas simuladas | Datas (2026) | Objetivo principal | Responsável pelo registo |
| --- | --- | --- | --- | --- |
| Sprint 1 | 1 e 2 | 24 a 27 de novembro | Base da aplicação e acesso seguro: requisitos, casos de uso, modelo de dados, autenticação e base da interface | Membro 1 |
| Sprint 2 | 3 e 4 | 28 de novembro a 1 de dezembro | Gestão administrativa e alunos: turnos, cursos, classes, turmas e alunos | Membro 2 |
| Sprint 3 | 5 e 6 | 2 a 5 de dezembro | Ocorrências: registo e consulta, vários alunos por ocorrência, testemunhas e intervenientes | Membro 3 |
| Sprint 4 | 7 e 8 | 6 a 9 de dezembro | Medidas e histórico: registo e acompanhamento das medidas e consulta do histórico individual | Membro 4 |
| Sprint 5 | 9 e 10 | 10 a 13 de dezembro | Consolidação: testes finais, acessibilidade e responsividade, publicação (se possível), relatório e entrega | Membro 1 |

**Fluxo de trabalho no GitHub.** Cada tarefa é descrita numa issue com critérios de aceitação, etiqueta do produto mínimo e sprint associada no campo de iteração. Cada membro trabalha num ramo próprio para a issue, com commits de mensagens objetivas, e abre um Pull Request com `Closes #n`; outro membro revê (comentário, aprovação ou pedido de alterações) antes de o PR ser integrado na `main`. No fim de cada sprint, o último commit recebe a etiqueta `sprint-N` (`git tag sprint-N && git push --tags`). O registo de cada evento (planeamento, reuniões diárias, revisão, retrospetiva) é atualizado no ficheiro `sprints/sprint-N.md` no próprio dia, através de um Pull Request.

**Medidas de fluxo.** No fim de cada sprint, a partir do quadro, calculam-se e registam-se no ficheiro da sprint: o **trabalho em curso máximo** (maior número de itens na coluna «Em curso» durante a sprint), o **débito** (número de itens concluídos na sprint), a **idade do item mais antigo ainda em curso** (dias desde a entrada em «Em curso» do item mais antigo por concluir) e o **tempo de ciclo** de três issues concluídas (dias entre a entrada em «Em curso» e a passagem a «Concluído»). Os valores são interpretados na retrospetiva.

## 9. Regras de uso da inteligência artificial (Atividade 8)

O grupo usa inteligência artificial apenas como ferramenta de apoio (explicar conceitos, sugerir código, rever texto) e cumpre quatro regras:

- Verificar nas fontes oficiais tudo o que a IA disser (scrumguides.org, kanbanguides.org, agilesmanifesto.org, docs.github.com, w3.org/TR/WCAG22, nngroup.com).
- Indicar no relatório onde e como a IA foi usada (ferramenta, finalidade e parte do trabalho).
- Garantir que cada membro consegue explicar, sozinho, qualquer parte do código e do relatório.
- O processo é do grupo: as issues, os ramos, as revisões e os registos das sprints são feitos pelos membros e ficam registados no GitHub.

### Verificação de uma resposta de IA (Atividade 8)

| | |
| --- | --- |
| **Ferramenta** | Qoder (assistente de IA) |
| **Data** | 25/12/2026 |
| **Pergunta** | «Quais são os papéis do Scrum e os seus eventos?» |
| **Resposta obtida** | «O Scrum define três papéis: o Product Owner, responsável por maximizar o valor do produto e gerir o Product Backlog; o Scrum Master, responsável por garantir que o Scrum é aplicado corretamente; e a Development Team (equipa de desenvolvimento), responsável por entregar o incremento. Os cinco eventos do Scrum são: Sprint, Sprint Planning, Daily Scrum, Sprint Review e Sprint Retrospective.» |
| **Análise (comparação com o Scrum Guide 2020)** | 1) **Termos desatualizados:** o Guia 2020 fala em *responsabilidades* (*accountabilities*) e não em «papéis», e designa os membros da equipa por **Developers**, não por «Development Team» (designação do Guia 2017); o Product Owner, o Scrum Master e os Developers formam um único Scrum Team. 2) **Omissão dos compromissos:** a resposta não refere que cada artefacto tem um compromisso associado — Product Backlog → Product Goal, Sprint Backlog → Sprint Goal, Increment → Definition of Done (secção «Scrum Artifacts»). 3) **Omissão das timeboxes e do propósito:** não indica que o Sprint é o evento que contém os outros quatro nem as durações máximas para uma sprint de um mês — Sprint até 1 mês, Sprint Planning até 8 horas, Daily Scrum 15 minutos, Sprint Review até 4 horas, Sprint Retrospective até 3 horas (secção «Scrum Events»). 4) **Daily Scrum:** a resposta não esclarece que é um evento de 15 minutos para os Developers inspecionarem o progresso e adaptarem o Sprint Backlog; o Product Owner ou o Scrum Master só participam se estiverem a trabalhar em itens do Sprint Backlog. |
| **Referência** | Schwaber, K.; Sutherland, J. *The Scrum Guide*. 2020 — secções «Scrum Team» (*Accountabilities*) e «Scrum Events» (*Timeboxes*). |

### Declaração de uso de IA no projeto

No âmbito deste projeto foi usada a ferramenta **Qoder** (assistente de IA) como apoio à implementação do frontend (estrutura HTML, estilos CSS e scripts JavaScript), à revisão de código, à redação dos testes automáticos (`tests/frontend-smoke.js`) e desta documentação (README, processo.md, registos das sprints). As sugestões da ferramenta foram revistas e verificadas pela equipa nas fontes oficiais antes de serem aceites; cada membro é responsável por conseguir explicar o código e o texto que entrega. O processo (issues, ramos, Pull Requests, revisões e registos das sprints) é realizado pelos membros do grupo e fica registado no GitHub.
