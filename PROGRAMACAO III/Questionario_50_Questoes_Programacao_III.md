# Questionário — Programação III

**Tema:** Linguagem Técnica de Programação III — PHP, Adianti Framework e UI/UX  
**Base:** Questionário de Revisão — Sistema de Atendimento NIP (UNIFADESA)  
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar o guia.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões curtas e discursivas, escreva com suas próprias palavras e use exemplos do sistema quando possível.
4. Só depois de terminar, confira o **Gabarito e critérios de correção** no final.
5. Se errar, volte ao bloco correspondente do guia e refaça a questão.

**Folha de respostas — Parte I e Parte II**

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
|   |   |   |   |   |   |   |   |   |    |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|----|----|----|----|----|----|----|----|----|----|
|    |    |    |    |    |    |    |    |    |    |

| 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|----|----|----|----|----|----|----|----|----|----|
|    |    |    |    |    |    |    |    |    |    |

---

## Parte I — Múltipla escolha (questões 1 a 20)

**1.** Qual é a principal vantagem de utilizar um framework no desenvolvimento?

- **A)** Escrever todo o código do zero, sem bibliotecas.
- **B)** Eliminar a necessidade de banco de dados.
- **C)** Reutilizar componentes prontos e padronizar o código.
- **D)** Substituir a linguagem PHP por HTML puro.

**2.** Qual é a finalidade do PHP no sistema desenvolvido?

- **A)** Definir apenas o visual e as cores da interface.
- **B)** Rodar exclusivamente no navegador do usuário.
- **C)** Substituir o banco de dados e a persistência.
- **D)** Executar a lógica no servidor e processar dados.

**3.** O que é uma classe na programação orientada a objetos?

- **A)** Modelo que define atributos e métodos do objeto.
- **B)** Arquivo de imagem usado pela interface do sistema.
- **C)** Banco de dados que guarda apenas números.
- **D)** Função isolada que não possui estado interno.

**4.** O que significa `class atendimento1 extends TPage`?

- **A)** A classe apaga a TPage e cria outra página.
- **B)** A classe herda recursos e comportamentos de TPage.
- **C)** A classe transforma TPage em um banco de dados.
- **D)** A classe impede o uso de métodos da classe pai.

**5.** Qual é a finalidade da classe TPage?

- **A)** Validar e-mails e campos obrigatórios do formulário.
- **B)** Representar uma página e organizar seus componentes.
- **C)** Guardar dados da sessão entre requisições.
- **D)** Criar tabelas e índices no banco de dados.

**6.** Qual é a função do método `__construct()` em uma classe PHP?

- **A)** Executado apenas quando o usuário fecha o sistema.
- **B)** Substitui o método `parent::__construct()` da classe pai.
- **C)** Cria automaticamente o banco de dados do sistema.
- **D)** Executado ao instanciar o objeto; inicializa a página.

**7.** Para que serve a instrução `parent::__construct()`?

- **A)** Executar o construtor da classe pai antes.
- **B)** Criar uma nova instância da classe filha.
- **C)** Apagar os atributos herdados da classe pai.
- **D)** Validar os campos do formulário no navegador.

**8.** O que significa a declaração `private $form`?

- **A)** Atributo público acessível por qualquer classe.
- **B)** Método que cria formulários automaticamente.
- **C)** Atributo acessível apenas dentro da própria classe.
- **D)** Constante global usada por todas as páginas.

**9.** Qual é a finalidade do operador `new` em PHP?

- **A)** Criar uma instância de uma classe.
- **B)** Declarar uma variável privada na classe.
- **C)** Executar o construtor da classe pai.
- **D)** Importar uma biblioteca externa no PHP.

**10.** Qual é a finalidade do `TRequiredValidator`?

- **A)** Definir o formato de exibição de uma data.
- **B)** Armazenar os dados do formulário na sessão.
- **C)** Verificar se um campo obrigatório foi preenchido.
- **D)** Criar uma lista de opções para o usuário.

**11.** Qual é a diferença entre os componentes `TEntry` e `TText`?

- **A)** TEntry aceita várias linhas; TText é uma linha.
- **B)** TEntry é uma linha; TText aceita várias linhas.
- **C)** Ambos servem apenas para exibir imagens.
- **D)** Ambos validam endereços de e-mail automaticamente.

**12.** Para que serve o componente `TCombo`?

- **A)** Marcar várias opções visíveis ao mesmo tempo.
- **B)** Pesquisar e selecionar múltiplos itens.
- **C)** Exibir a sequência de etapas do cadastro.
- **D)** Selecionar um valor único em uma lista.

**13.** Qual é a finalidade do componente `TCheckGroup`?

- **A)** Permitir selecionar apenas uma opção da lista.
- **B)** Pesquisar itens em uma base remota.
- **C)** Validar os campos obrigatórios do formulário.
- **D)** Permitir marcar uma ou mais opções visíveis.

**14.** Qual é a diferença entre `TCombo`, `TCheckGroup` e `TMultiSearch`?

- **A)** Combo: uma escolha; CheckGroup: várias; MultiSearch: pesquisa.
- **B)** Combo: várias; CheckGroup: uma; MultiSearch: nenhuma.
- **C)** Todos permitem apenas uma escolha por vez.
- **D)** Todos servem apenas para exibir textos longos.

**15.** Qual é a finalidade dos componentes `TDate` e `TTime`?

- **A)** Exibir indicadores de progresso entre etapas.
- **B)** Validar endereços de e-mail e campos obrigatórios.
- **C)** Facilitar a entrada de datas e horários.
- **D)** Criar listas de seleção com múltiplos itens.

**16.** Para que serve o componente `TArrowStep` nas cinco páginas?

- **A)** Validar a máscara de telefone e de data.
- **B)** Mostrar a sequência de etapas e o progresso.
- **C)** Guardar os dados do formulário na sessão.
- **D)** Criar tabelas e índices no banco de dados.

**17.** Qual é a função do método `setCurrentKey()` no `TArrowStep`?

- **A)** Definir o formato de data exibido ao usuário.
- **B)** Armazenar o formulário na sessão do usuário.
- **C)** Definir a etapa atual e destacá-la no indicador.
- **D)** Validar o campo obrigatório antes de avançar.

**18.** Qual é a finalidade do método `addFields()`?

- **A)** Criar uma nova instância da classe TPage.
- **B)** Recuperar os dados gravados na sessão.
- **C)** Definir a máscara de um campo de telefone.
- **D)** Adicionar e organizar rótulos e campos no formulário.

**19.** O que significa a instrução `$campo->setSize('100%')`?

- **A)** Configura a largura para ocupar o espaço disponível.
- **B)** Define o valor inicial do campo como 100.
- **C)** Limita o campo a 100 caracteres digitados.
- **D)** Aplica uma máscara de percentual ao campo.

**20.** Qual é a finalidade da propriedade `placeholder`?

- **A)** Substituir o rótulo permanente do campo.
- **B)** Exibir orientação temporária dentro do campo.
- **C)** Validar o valor antes do envio do formulário.
- **D)** Definir a máscara de formatação do campo.

---

## Parte II — Verdadeiro ou falso (questões 21 a 30)

**21.** O `TEntry` recebe texto em uma única linha. **( ) V ( ) F**

**22.** O `TText` é indicado para textos longos com várias linhas, como observações. **( ) V ( ) F**

**23.** O `setMask()` garante, sozinho, que o dado informado é válido. **( ) V ( ) F**

**24.** O `setMask()` define o formato exibido ao usuário; o `setDatabaseMask()` define o formato usado pelo banco. **( ) V ( ) F**

**25.** A validação no cliente é suficiente; a validação no servidor é opcional. **( ) V ( ) F**

**26.** O `TEmailValidator` confirma que a conta de e-mail realmente existe. **( ) V ( ) F**

**27.** A `TSession` mantém informações associadas ao usuário entre requisições. **( ) V ( ) F**

**28.** O `TSession::delValue()` remove o valor associado a uma chave. **( ) V ( ) F**

**29.** O `getData()` preenche os campos; o `setData()` recupera os valores. **( ) V ( ) F**

**30.** Uma interface Wizard conduz o usuário por etapas até concluir uma tarefa. **( ) V ( ) F**

---

## Parte III — Resposta curta (questões 31 a 40)

**31.** Qual é a principal vantagem de usar um framework no desenvolvimento?

Resposta: ______________________________________________________________________

**32.** O que significa `class atendimento1 extends TPage`?

Resposta: ______________________________________________________________________

**33.** Para que serve `parent::__construct()`?

Resposta: ______________________________________________________________________

**34.** Diferencie `TEntry`, `TText` e `TCombo`.

Resposta: ______________________________________________________________________

**35.** Diferencie `TCombo`, `TCheckGroup` e `TMultiSearch`.

Resposta: ______________________________________________________________________

**36.** Para que servem o `TArrowStep` e o `setCurrentKey()`?

Resposta: ______________________________________________________________________

**37.** Diferencie `setMask()` e `setDatabaseMask()`.

Resposta: ______________________________________________________________________

**38.** Diferencie validação no cliente e validação no servidor.

Resposta: ______________________________________________________________________

**39.** Diferencie `TSession::setValue()`, `getValue()` e `delValue()`.

Resposta: ______________________________________________________________________

**40.** Diferencie `getData()` e `setData()` em um formulário.

Resposta: ______________________________________________________________________

---

## Parte IV — Questões discursivas (questões 41 a 50)

**41.** Explique o papel do PHP e do Adianti Framework no sistema, e a vantagem de usar um framework.

Resposta: ______________________________________________________________________

**42.** Explique herança, `extends TPage`, `__construct()` e `parent::__construct()` no projeto.

Resposta: ______________________________________________________________________

**43.** Explique os componentes `TEntry`, `TText`, `TCombo`, `TCheckGroup`, `TMultiSearch`, `TDate` e `TTime`, com exemplos de uso.

Resposta: ______________________________________________________________________

**44.** Explique o `TArrowStep`, o `setCurrentKey()`, o `addFields()` e o `setSize()` na construção das cinco etapas.

Resposta: ______________________________________________________________________

**45.** Explique validação no cliente × servidor, `TRequiredValidator`, `TEmailValidator` e o papel das máscaras.

Resposta: ______________________________________________________________________

**46.** Explique sessão, `TSession` e os métodos `setValue()`, `getValue()` e `delValue()`. Por que usar sessão no cadastro em cinco etapas?

Resposta: ______________________________________________________________________

**47.** Explique por que o cadastro foi dividido em cinco etapas e o que é uma interface Wizard.

Resposta: ______________________________________________________________________

**48.** Explique usabilidade e por que usar indicador de progresso, agrupar campos e escolher componentes adequados.

Resposta: ______________________________________________________________________

**49.** Explique por que padronizar a interface, usar botões com nomes claros e identificar campos obrigatórios.

Resposta: ______________________________________________________________________

**50.** Explique a importância de conhecer o público-alvo antes de desenvolver a interface.

Resposta: ______________________________________________________________________

---
---

# Gabarito e critérios de correção

> **Atenção:** não leia esta parte antes de responder. Use o gabarito para corrigir e voltar ao guia nos pontos em que errar.

## Parte I — Múltipla escolha

| Questão | Resposta | Comentário curto |
|---|---|---|
| 1 | **C** | Framework reutiliza componentes e padroniza o código. |
| 2 | **D** | PHP executa a lógica no servidor. |
| 3 | **A** | Classe é o modelo para criar objetos. |
| 4 | **B** | `extends` indica herança de TPage. |
| 5 | **B** | TPage representa uma página da aplicação. |
| 6 | **D** | O construtor roda ao instanciar o objeto. |
| 7 | **A** | Chama o construtor da classe pai. |
| 8 | **C** | `private` restringe o acesso à própria classe. |
| 9 | **A** | `new` cria uma instância. |
| 10 | **C** | TRequiredValidator verifica campo obrigatório. |
| 11 | **B** | TEntry é uma linha; TText é multilinha. |
| 12 | **D** | TCombo permite uma escolha. |
| 13 | **D** | TCheckGroup permite várias escolhas visíveis. |
| 14 | **A** | Combo: uma; CheckGroup: várias; MultiSearch: pesquisa. |
| 15 | **C** | TDate e TTime formatam data e hora. |
| 16 | **B** | TArrowStep mostra etapas e progresso. |
| 17 | **C** | setCurrentKey destaca a etapa atual. |
| 18 | **D** | addFields organiza rótulos e campos. |
| 19 | **A** | setSize('100%') define a largura. |
| 20 | **B** | Placeholder orienta, mas não substitui o rótulo. |

## Parte II — Verdadeiro ou falso

| Questão | Resposta | Correção |
|---|---|---|
| 21 | **V** | TEntry é para texto curto em uma linha. |
| 22 | **V** | TText aceita múltiplas linhas. |
| 23 | **F** | Máscara formata; não garante validade sozinha. |
| 24 | **V** | Máscara de tela × máscara de banco. |
| 25 | **F** | A validação no servidor é indispensável; a do cliente pode ser contornada. |
| 26 | **F** | Valida o formato, não confirma a existência da conta. |
| 27 | **V** | Sessão mantém dados entre requisições. |
| 28 | **V** | delValue remove o valor da chave. |
| 29 | **F** | É o contrário: getData recupera; setData preenche. |
| 30 | **V** | Wizard é uma sequência de etapas. |

## Parte III — Resposta curta

**31.** Reutilizar componentes e estruturas prontas, padronizando o código e reduzindo o tempo de desenvolvimento e manutenção.

**32.** A classe `atendimento1` herda da classe `TPage`, podendo usar seus recursos e comportamentos para construir uma página do sistema.

**33.** Executar o construtor da classe pai, inicializando a estrutura herdada de `TPage` antes da configuração da página.

**34.** `TEntry` recebe texto curto em uma linha; `TText` permite textos com várias linhas, como observações; `TCombo` apresenta uma lista de opções para selecionar um único valor.

**35.** `TCombo` permite uma escolha única; `TCheckGroup` permite marcar várias opções visíveis; `TMultiSearch` permite pesquisar e selecionar múltiplos itens.

**36.** `TArrowStep` exibe a sequência de etapas e o progresso; `setCurrentKey()` define a chave da etapa atual e a destaca no indicador.

**37.** `setMask()` define o formato apresentado ao usuário (ex.: `dd/mm/yyyy`); `setDatabaseMask()` define o formato usado na representação para o banco (ex.: `yyyy-mm-dd`).

**38.** A validação no cliente ocorre no navegador e dá retorno rápido; a validação no servidor ocorre no backend e é indispensável, pois a do navegador pode ser contornada.

**39.** `setValue()` armazena um valor associado a uma chave; `getValue()` recupera esse valor; `delValue()` remove o valor associado à chave.

**40.** `getData()` recupera os valores dos campos; `setData()` preenche os campos com os dados fornecidos, por exemplo os recuperados da sessão.

## Parte IV — Questões discursivas

**41.** O PHP executa a lógica da aplicação no servidor, constrói formulários, processa dados e controla navegação e persistência. O Adianti Framework fornece componentes e estruturas prontas para as páginas. A vantagem do framework é reutilizar componentes, padronizar o código e reduzir tempo de desenvolvimento e manutenção.

**42.** Herança permite que uma classe reaproveite atributos e métodos de outra. `class atendimento1 extends TPage` faz `atendimento1` herdar de `TPage`, que representa uma página da aplicação. `__construct()` é o construtor, executado ao instanciar o objeto, e inicializa os componentes da página. `parent::__construct()` executa o construtor da classe pai antes da configuração da página.

**43.** `TEntry`: texto curto em uma linha (nome, telefone, e-mail). `TText`: texto longo em várias linhas (observações). `TCombo`: lista com uma única escolha. `TCheckGroup`: várias caixas de seleção visíveis, com uma ou mais marcadas. `TMultiSearch`: pesquisa e seleção de múltiplos itens. `TDate` e `TTime`: entrada de datas e horários, com formatos configuráveis.

**44.** `TArrowStep` mostra visualmente a sequência das cinco etapas e o progresso. `setCurrentKey()` define a etapa atual e a destaca. `addFields()` adiciona e organiza rótulos e campos no formulário, estruturando linhas e colunas. `setSize('100%')` faz o componente ocupar toda a largura disponível no contêiner.

**45.** A validação no cliente roda no navegador e dá retorno rápido, mas pode ser contornada. A validação no servidor roda no backend e é indispensável. `TRequiredValidator` verifica se um campo obrigatório foi preenchido; `TEmailValidator` verifica o formato do e-mail, mas não confirma a existência da conta. Máscaras como `setMask()` formatam a entrada, mas não garantem sozinhas a validade do dado.

**46.** Sessão é um mecanismo que mantém informações associadas ao usuário entre requisições. `TSession` preserva temporariamente os dados preenchidos durante a navegação entre as cinco etapas, permitindo recuperar e revisar as informações. `setValue()` armazena, `getValue()` recupera e `delValue()` remove o valor associado a uma chave.

**47.** O cadastro foi dividido em cinco etapas para organizar as informações em grupos lógicos, facilitar o preenchimento e a revisão e evitar que o usuário lide com todos os campos de uma vez. Uma interface Wizard conduz o usuário por uma sequência de etapas até a conclusão da tarefa, como o cadastro de atendimento.

**48.** Usabilidade é permitir que o usuário realize tarefas com eficácia, eficiência e satisfação em determinado contexto. O indicador de progresso mostra onde o usuário está e o que falta; agrupar campos relacionados cria organização lógica e ajuda a compreender o contexto; escolher o componente adequado facilita o preenchimento e reduz erros.

**49.** Padronizar a interface facilita o aprendizado, torna a navegação previsível e permite reconhecer componentes e funções. Botões “Anterior”, “Próximo” e “Concluir” devem ser claros para que o usuário entenda a ação antes de clicar. Identificar campos obrigatórios informa quais dados são indispensáveis; o asterisco ajuda, mas não substitui a validação no código.

**50.** Conhecer o público-alvo permite adequar a interface às necessidades, habilidades e dificuldades dos usuários, tornando o sistema mais intuitivo, acessível e eficiente.

---

**Fim do questionário.**
