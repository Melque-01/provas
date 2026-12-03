# Questionário — Sistemas Operacionais

**Tema:** Sistemas de Arquivos (Cap. 4 — Tanenbaum & Bos)  
**Base:** Guia de Estudo — Sistemas de Arquivos (seções 4.1.1 a 4.2.1)  
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar o guia.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões curtas e discursivas, escreva com suas próprias palavras.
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

**1.** Um processo só consegue guardar informação no próprio espaço de endereçamento. Qual alternativa apresenta os três problemas dessa abordagem?

- **A)** Capacidade limitada; perda ao terminar; acesso por um único processo.
- **B)** Capacidade ilimitada; perda de nomes; acesso por um único processo.
- **C)** Lentidão na execução; falta de memória; falta de CPU.
- **D)** Dependência de hardware; ausência de nomes; ausência de permissões.

**2.** Quais são os três requisitos do armazenamento de longo prazo?

- **A)** Capacidade, persistência e compartilhamento.
- **B)** Velocidade, criptografia e compactação.
- **C)** Redundância, backup e replicação.
- **D)** Nomeação, extensão e permissão.

**3.** Como o disco é visto pelo sistema de arquivos?

- **A)** Como uma sequência linear de blocos fixos, lidos e escritos.
- **B)** Como uma árvore de diretórios hierárquica, percorrida pela chave.
- **C)** Como um conjunto de processos em execução simultânea no sistema.
- **D)** Como uma memória RAM volátil, dividida em páginas fixas.

**4.** O que o arquivo abstrai?

- **A)** O processador, as threads e a execução ativa.
- **B)** O disco e a localização física dos dados.
- **C)** A memória virtual e a paginação fixa usada.
- **D)** A rede e os protocolos de comunicação usados.

**5.** No UNIX/Linux, os nomes `maria`, `Maria` e `MARIA`:

- **A)** São o mesmo arquivo, independente de diretório.
- **B)** São três arquivos diferentes, com conteúdo independente.
- **C)** Só são diferentes se tiverem extensões distintas.
- **D)** Não são permitidos em nenhum desses sistemas.

**6.** O padrão 8.3 significa:

- **A)** 8 caracteres de nome e 3 caracteres de extensão.
- **B)** 8 bits por caractere e 3 níveis de diretório.
- **C)** 8 blocos de dados e 3 blocos de metadados.
- **D)** 8 arquivos por diretório e 3 diretórios por disco.

**7.** Qual é o sistema de arquivos nativo das versões Windows NT/2000/XP/Vista/7/8, com nomes em Unicode?

- **A)** FAT-16.
- **B)** FAT-32.
- **C)** NTFS.
- **D)** exFAT.

**8.** Qual sistema da Microsoft é otimizado para *flash drives* e sistemas de arquivos grandes, sendo o único moderno da Microsoft que o OS X lê e escreve?

- **A)** NTFS.
- **B)** ReFS.
- **C)** exFAT.
- **D)** FAT-16.

**9.** No UNIX, as extensões de arquivo:

- **A)** São impostas pelo próprio sistema operacional usado.
- **B)** São apenas convenção; o sistema não impõe.
- **C)** São obrigatórias e registradas pelo sistema usado.
- **D)** Só existem em arquivos binários executáveis usados.

**10.** No Windows, o que acontece ao clicar duas vezes em `file.docx`?

- **A)** O arquivo é convertido automaticamente em texto simples agora.
- **B)** O Word abre o arquivo; a extensão registra programa.
- **C)** O arquivo é executado como se fosse um programa.
- **D)** O Windows recusa abrir qualquer arquivo com extensão hoje.

**11.** Qual estrutura de arquivo é usada por UNIX/Linux, OS X e Windows?

- **A)** Sequência de registros de tamanho fixo.
- **B)** Árvore de registros ordenada por chave.
- **C)** Sequência de bytes, interpretada pelos programas.
- **D)** Registros de tamanho variável, sem chave.

**12.** Qual é a principal vantagem da árvore de registros?

- **A)** Reduzir o espaço ocupado no disco rígido.
- **B)** Busca rápida por chave, sem ler o arquivo.
- **C)** Dispensar o uso de diretórios no sistema.
- **D)** Ser o modelo adotado por UNIX e Windows.

**13.** Arquivos especiais de caracteres, no UNIX, modelam:

- **A)** Discos rígidos e unidades de armazenamento.
- **B)** Dispositivos seriais: terminais, impressoras e redes.
- **C)** Diretórios e estruturas do sistema usado.
- **D)** Arquivos executáveis, bibliotecas e módulos compilados.

**14.** Qual é a função do número mágico no cabeçalho de um executável?

- **A)** Criptografar o código-fonte do programa inteiro usado.
- **B)** Identificar o arquivo como executável, evitando erros.
- **C)** Indicar o tamanho total do disco usado.
- **D)** Armazenar a senha do proprietário registrado atual.

**15.** Qual afirmação sobre acesso sequencial e acesso aleatório é correta?

- **A)** O sequencial rebobina; o aleatório usa o `seek`.
- **B)** O aleatório só lê do começo ao fim.
- **C)** O sequencial veio dos discos; o aleatório, das fitas.
- **D)** Ambos exigem ler todos os registros anteriores, sempre.

**16.** Como funciona a flag de arquivamento usada em backup?

- **A)** O backup zera o bit; o SO o recoloca depois.
- **B)** O sistema zera o bit; o backup o recoloca depois.
- **C)** O bit indica que o arquivo é somente leitura.
- **D)** O bit apaga o arquivo logo depois do backup.

**17.** Por que a chamada `close` é importante?

- **A)** Libera a tabela interna e grava o último bloco.
- **B)** Criptografa o arquivo fechado no disco rígido atual.
- **C)** Renomeia o arquivo aberto no disco atual do sistema.
- **D)** Apaga o arquivo do disco, liberando espaço usado.

**18.** No programa `copyfile`, por que `write` usa `rd_count` e não `BUF_SIZE`?

- **A)** O último `read` pode retornar menos de 4096.
- **B)** O `BUF_SIZE` é maior que o disco inteiro.
- **C)** O `rd_count` é o número do descritor aberto.
- **D)** O `write` não aceita buffer de dados usados.

**19.** Um diretório de nível único:

- **A)** Contém todos os arquivos em um único diretório.
- **B)** É obrigatório em todos os sistemas modernos usados.
- **C)** Só existe em sistemas UNIX e Linux atuais.
- **D)** Impede a criação de arquivos novos no sistema.

**20.** O que a chamada `open` faz?

- **A)** Cria o arquivo sem dados e com atributos.
- **B)** Carrega atributos e endereços de disco na memória.
- **C)** Remove o arquivo e libera espaço no disco.
- **D)** Renomeia o arquivo no disco, mantendo os dados.

---

## Parte II — Verdadeiro ou falso (questões 21 a 30)

**21.** Um arquivo desaparece automaticamente quando o processo que o criou termina. **( ) V ( ) F**

**22.** No UNIX, as extensões são impostas pelo sistema operacional; no Windows, são apenas convenção. **( ) V ( ) F**

**23.** Um arquivo pode ser visto como um espaço de endereçamento que modela o disco, e não a RAM. **( ) V ( ) F**

**24.** Nenhum sistema de propósito geral atual usa a sequência de registros de tamanho fixo como estrutura primária. **( ) V ( ) F**

**25.** Arquivos binários podem ser impressos diretamente e produzem texto legível. **( ) V ( ) F**

**26.** Todo sistema operacional deve reconhecer pelo menos um tipo de arquivo: o seu próprio executável. **( ) V ( ) F**

**27.** No acesso sequencial, é possível voltar ao início do arquivo (rebobinar). **( ) V ( ) F**

**28.** A flag de arquivamento é zerada pelo programa de backup e recolocada pelo sistema operacional quando o arquivo é modificado. **( ) V ( ) F**

**29.** A chamada `read` retorna 0 no fim do arquivo, e o laço do `copyfile` termina. **( ) V ( ) F**

**30.** Um diretório não é um arquivo; é apenas uma lista mantida fora do sistema de arquivos. **( ) V ( ) F**

---

## Parte III — Resposta curta (questões 31 a 40)

**31.** Cite os três requisitos do armazenamento de longo prazo.

Resposta: ______________________________________________________________________

**32.** Qual é a diferença entre processo, arquivo e sistema de arquivos?

Resposta: ______________________________________________________________________

**33.** O que é o padrão 8.3 e qual sistema de arquivos o usava?

Resposta: ______________________________________________________________________

**34.** Explique, em uma frase para cada, a diferença entre FAT-16, FAT-32, NTFS, ReFS e exFAT.

Resposta: ______________________________________________________________________

**35.** Quais são as três estruturas de arquivo? Qual delas UNIX/Windows usam?

Resposta: ______________________________________________________________________

**36.** Para que serve o número mágico de um executável?

Resposta: ______________________________________________________________________

**37.** Diferencie arquivo regular, diretório, arquivo especial de caracteres e arquivo especial de blocos.

Resposta: ______________________________________________________________________

**38.** O que são metadados? Cite cinco atributos de arquivo.

Resposta: ______________________________________________________________________

**39.** O que faz a chamada `seek`?

Resposta: ______________________________________________________________________

**40.** Por que `close` é importante e o que é um descritor de arquivo?

Resposta: ______________________________________________________________________

---

## Parte IV — Questões discursivas (questões 41 a 50)

**41.** Explique por que os sistemas de arquivos existem, relacionando os três problemas do espaço de endereçamento com os três requisitos do armazenamento de longo prazo.

Resposta: ______________________________________________________________________

**42.** Explique como o arquivo é uma abstração do disco. O que ele esconde do usuário e do programador?

Resposta: ______________________________________________________________________

**43.** Compare as regras de nomeação de UNIX, MS-DOS e Windows, incluindo maiúsculas/minúsculas, padrão 8.3 e extensões.

Resposta: ______________________________________________________________________

**44.** Descreva as três estruturas de arquivo, com vantagens, limitações e exemplos de uso.

Resposta: ______________________________________________________________________

**45.** Diferencie arquivos ASCII e binários. Explique as cinco seções de um executável UNIX e o papel do número mágico.

Resposta: ______________________________________________________________________

**46.** Compare acesso sequencial e acesso aleatório, com exemplos de uso e a função do `seek`.

Resposta: ______________________________________________________________________

**47.** Explique o que são atributos de arquivo e como a flag de arquivamento ajuda o backup. Cite outros atributos ligados à proteção.

Resposta: ______________________________________________________________________

**48.** Descreva o funcionamento do programa `copyfile`, explicando `argc`, `argv`, descritores, buffer, `rd_count`, fim de arquivo e códigos de saída.

Resposta: ______________________________________________________________________

**49.** Explique o que é um diretório de nível único, suas vantagens e por que o CDC 6600 é um exemplo curioso.

Resposta: ______________________________________________________________________

**50.** Por que o programa `copyfile` consegue copiar um arquivo sem conhecer a organização física do disco? Relacione com a abstração do sistema de arquivos.

Resposta: ______________________________________________________________________

---
---

# Gabarito e critérios de correção

> **Atenção:** não leia esta parte antes de responder. Use o gabarito para corrigir e voltar ao guia nos pontos em que errar.

## Parte I — Múltipla escolha

| Questão | Resposta | Comentário curto |
|---|---|---|
| 1 | **A** | Espaço de endereçamento é limitado, volátil e privado de um processo. |
| 2 | **A** | Capacidade, persistência e compartilhamento são os três requisitos. |
| 3 | **A** | O disco é uma sequência linear de blocos fixos; o SO só lê/escreve blocos. |
| 4 | **B** | O arquivo esconde a localização física e a organização do disco. |
| 5 | **B** | UNIX diferencia maiúsculas de minúsculas. |
| 6 | **A** | 8 caracteres de nome + 3 de extensão. |
| 7 | **C** | NTFS é o sistema nativo da família Windows NT. |
| 8 | **C** | exFAT é otimizado para flash e compatível com OS X. |
| 9 | **B** | No UNIX, extensão é convenção; o SO não a impõe. |
| 10 | **B** | Windows associa a extensão a um programa proprietário. |
| 11 | **C** | UNIX/Windows usam sequência de bytes; o programa interpreta. |
| 12 | **B** | A árvore ordenada por chave permite busca rápida. |
| 13 | **B** | Especiais de caracteres modelam dispositivos seriais de E/S. |
| 14 | **B** | O número mágico identifica o formato executável. |
| 15 | **A** | Sequencial pode rebobinar; aleatório usa `seek` e lê em qualquer ordem. |
| 16 | **A** | Backup zera; o SO recoloca o bit quando o arquivo muda. |
| 17 | **A** | `close` libera a tabela interna e força a gravação do último bloco. |
| 18 | **A** | O último `read` pode ser parcial; `rd_count` reflete os bytes reais. |
| 19 | **A** | Um único diretório contém todos os arquivos. |
| 20 | **B** | `open` carrega atributos e endereços para a memória. |

## Parte II — Verdadeiro ou falso

| Questão | Resposta | Correção |
|---|---|---|
| 21 | **F** | O arquivo persiste até o proprietário removê-lo explicitamente. |
| 22 | **F** | É o contrário: no UNIX é convenção; no Windows há significado registrado. |
| 23 | **V** | O arquivo modela o disco, não a RAM. |
| 24 | **V** | Registros fixos vêm de mainframes antigos; não são estrutura primária atual. |
| 25 | **F** | Imprimir binário produz “lixo” incompreensível. |
| 26 | **V** | Todo SO reconhece ao menos o próprio formato executável. |
| 27 | **V** | O acesso sequencial permite rebobinar. |
| 28 | **V** | É exatamente o funcionamento descrito no guia. |
| 29 | **V** | `read` retorna 0 no fim do arquivo; o laço encerra. |
| 30 | **F** | Diretórios também são arquivos do sistema. |

## Parte III — Resposta curta

**31.** Capacidade (armazenar muita informação), persistência (sobreviver ao término do processo) e compartilhamento (vários processos acessarem ao mesmo tempo).

**32.** Processo é o programa em execução, que cria e usa arquivos e desaparece ao terminar. Arquivo é a unidade lógica de informação persistente, que sobrevive ao processo e é acessada pelo nome. Sistema de arquivos é a parte do SO que estrutura, nomeia, acessa, protege, implementa e gerencia os arquivos.

**33.** Padrão de nome com 1 a 8 caracteres e extensão opcional de 1 a 3 caracteres. Era usado pelo FAT-16 (MS-DOS, Windows 95 e 98).

**34.** FAT-16: usado por MS-DOS/Windows 95/98, nomes 8.3. FAT-32: extensão do FAT-16 (Windows 98), muito parecido. NTFS: nativo da família Windows NT, mais avançado, nomes em Unicode. ReFS: *Resilient File System*, segundo sistema do Windows 8, voltado a servidores. exFAT: extensão do FAT-32 otimizada para flash drives e sistemas grandes; único moderno da Microsoft que o OS X lê e escreve.

**35.** (a) Sequência de bytes; (b) sequência de registros de tamanho fixo; (c) árvore de registros. UNIX/Linux, OS X e Windows usam sequência de bytes.

**36.** Identificar o arquivo como executável e evitar que algo fora do formato seja executado por acidente.

**37.** Regular: contém informação do usuário, ASCII ou binário. Diretório: arquivo do sistema que mantém a estrutura do sistema de arquivos. Especial de caracteres: modela dispositivos de E/S seriais (terminal, impressora, rede). Especial de blocos: modela discos. Os especiais de caracteres e de blocos são do UNIX.

**38.** Metadados são informações extras associadas ao arquivo, além do nome e dos dados. Exemplos: proteção, senha, criador, proprietário, somente leitura, oculto, sistema, arquivamento, ASCII/binário, acesso aleatório, temporário, travamento, tamanho do registro, posição/tamanho da chave, datas de criação/acesso/alteração, tamanho atual e tamanho máximo.

**39.** Reposiciona o ponteiro do arquivo para acesso aleatório; a leitura ou escrita seguinte ocorre a partir dali.

**40.** `close` libera espaço na tabela interna (o SO limita o número de arquivos abertos por processo) e força a escrita do último bloco, mesmo que não esteja cheio. Descritor de arquivo é um pequeno inteiro devolvido por `open`/`create` que identifica o arquivo aberto; o valor `-1` indica falha.

## Parte IV — Questões discursivas

**41.** O espaço de endereçamento de um processo tem capacidade limitada, perde a informação quando o processo termina e só permite acesso por aquele processo. Para resolver isso, o armazenamento de longo prazo precisa de capacidade, persistência e compartilhamento. O sistema de arquivos e o conceito de arquivo fornecem essas três propriedades, abstraindo o disco e permitindo nomear, proteger e compartilhar a informação.

**42.** O arquivo é uma abstração porque o usuário e o programador enxergam nome, conteúdo, operações e proteção, sem conhecer blocos, setores, endereços físicos, alocação de espaço livre ou tamanho de bloco. Assim como o processo abstrai o processador e o espaço de endereçamento abstrai a memória, o arquivo abstrai o disco. O SO e o sistema de arquivos traduzem as operações lógicas (`read`, `write`, `seek`) em operações físicas de bloco.

**43.** UNIX: diferencia maiúsculas de minúsculas (`maria`, `Maria`, `MARIA` são arquivos distintos); extensão é convenção, o usuário decide o tamanho e pode haver várias (`homepage.html.zip`). MS-DOS: não diferencia maiúsculas de minúsculas; usa o padrão 8.3 (1–8 caracteres + extensão de 1–3); FAT-16. Windows: não diferencia maiúsculas de minúsculas; é consciente das extensões e registra um programa proprietário para cada uma; usa NTFS com nomes em Unicode e nomes longos; ainda suporta FAT, hoje obsoleto.

**44.** Sequência de bytes: máxima flexibilidade, o SO não interpreta o conteúdo, o significado fica por conta dos programas; usado por UNIX/Linux, OS X e Windows. Sequência de registros de tamanho fixo: leitura e escrita por registro; veio dos cartões perfurados de 80 colunas e impressoras de 132 colunas; nenhum sistema de propósito geral atual usa como estrutura primária. Árvore de registros: registros de tamanhos variados, com campo-chave em posição fixa e árvore ordenada pela chave; busca rápida sem ler o arquivo todo; usada em alguns mainframes para dados comerciais.

**45.** ASCII: linhas de texto, pode ser exibido, impresso e editado; facilita *pipelines*; problema: linhas de tamanhos variados e convenções de fim de linha diferentes (CR, LF ou CRLF). Binário: todo o resto; a estrutura interna é conhecida pelos programas; imprimir produz lixo. Executável UNIX: (1) cabeçalho com número mágico, tamanhos, ponto de entrada e flags; (2) texto (código); (3) dados; (4) bits de realocação; (5) tabela de símbolos para depuração. O número mágico identifica o formato e evita execução acidental de algo inválido.

**46.** Acesso sequencial: lê bytes/registros em ordem, do começo, sem pular; pode rebobinar; é conveniente para fita magnética e para ler um texto do início ao fim. Acesso aleatório: lê em qualquer ordem ou acessa registros pela chave; surgiu com os discos; exemplo: banco de dados de reservas de voo, sem ler os registros dos outros voos. `seek` reposiciona o ponteiro para que a leitura/escrita continue dali.

**47.** Atributos são metadados: informações extras sobre o arquivo, como proteção, senha, criador, proprietário, flags, datas e tamanhos. A flag de arquivamento é zerada pelo backup e recolocada pelo SO quando o arquivo é modificado; assim o backup sabe quais arquivos precisam ser salvos. Atributos de proteção: proteção, senha, criador, proprietário e flag somente leitura.

**48.** `argc` é a quantidade de argumentos na linha de comando, incluindo o nome do programa; deve ser 3 (`copyfile`, origem, destino). `argv` é o vetor de ponteiros (`argv[0]`, `argv[1]`, `argv[2]`). O programa abre a origem com `open` e cria o destino com `creat`; os descritores `in_fd` e `out_fd` são inteiros pequenos e valem `-1` em caso de falha. O laço lê até `BUF_SIZE` (4096) bytes para o buffer; `rd_count` é a quantidade realmente lida; se for menor ou igual a 0, o laço termina (0 = fim de arquivo). A escrita usa `rd_count` porque o último `read` pode ser parcial. `close` fecha os dois arquivos. Códigos de saída: 0 = sucesso; 1 = erro de sintaxe (número errado de argumentos); 2, 3, 4 e 5 indicam erros em diferentes etapas (abrir origem, criar destino, escrever e última leitura).

**49.** Diretório de nível único é aquele em que todos os arquivos ficam em um único diretório, às vezes chamado de raiz. Era comum nos primeiros PCs, com um usuário só. Vantagens: simplicidade e localização rápida, pois há um único lugar para procurar. O CDC 6600, primeiro supercomputador do mundo, também usava um único diretório mesmo com muitos usuários, para manter o software simples.

**50.** Porque o programa usa apenas as chamadas lógicas `open`, `read`, `write` e `close`, com descritores de arquivo. Ele não sabe onde os blocos estão no disco, qual é o tamanho do bloco, como o espaço livre é gerenciado ou como o arquivo está alocado. O SO e o sistema de arquivos traduzem essas operações para os blocos físicos. É a abstração do arquivo funcionando: o programa enxerga um fluxo de bytes, não o hardware.

---

**Fim do questionário.**
