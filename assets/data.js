const QUIZ_DATA = {
  "os": {
    "id": "os",
    "label": "Sistemas Operacionais",
    "title": "Sistemas de Arquivos",
    "subtitle": "Cap. 4 — Tanenbaum & Bos",
    "description": "Nomeação, estruturas, atributos, operações e diretórios.",
    "sections": [
      {
        "id": "mc",
        "title": "Múltipla escolha",
        "type": "mc",
        "range": "1–20",
        "questions": [
          {
            "number": 1,
            "prompt": "Um processo só consegue guardar informação no próprio espaço de endereçamento. Qual alternativa apresenta os três problemas dessa abordagem?",
            "options": [
              {
                "key": "A",
                "text": "Capacidade limitada; perda ao terminar; acesso por um único processo."
              },
              {
                "key": "B",
                "text": "Capacidade ilimitada; perda de nomes; acesso por um único processo."
              },
              {
                "key": "C",
                "text": "Lentidão na execução; falta de memória; falta de CPU."
              },
              {
                "key": "D",
                "text": "Dependência de hardware; ausência de nomes; ausência de permissões."
              }
            ],
            "type": "mc",
            "id": "os-1",
            "answer": "A",
            "explanation": "Espaço de endereçamento é limitado, volátil e privado de um processo."
          },
          {
            "number": 2,
            "prompt": "Quais são os três requisitos do armazenamento de longo prazo?",
            "options": [
              {
                "key": "A",
                "text": "Capacidade, persistência e compartilhamento."
              },
              {
                "key": "B",
                "text": "Velocidade, criptografia e compactação."
              },
              {
                "key": "C",
                "text": "Redundância, backup e replicação."
              },
              {
                "key": "D",
                "text": "Nomeação, extensão e permissão."
              }
            ],
            "type": "mc",
            "id": "os-2",
            "answer": "A",
            "explanation": "Capacidade, persistência e compartilhamento são os três requisitos."
          },
          {
            "number": 3,
            "prompt": "Como o disco é visto pelo sistema de arquivos?",
            "options": [
              {
                "key": "A",
                "text": "Como uma sequência linear de blocos fixos, lidos e escritos."
              },
              {
                "key": "B",
                "text": "Como uma árvore de diretórios hierárquica, percorrida pela chave."
              },
              {
                "key": "C",
                "text": "Como um conjunto de processos em execução simultânea no sistema."
              },
              {
                "key": "D",
                "text": "Como uma memória RAM volátil, dividida em páginas fixas."
              }
            ],
            "type": "mc",
            "id": "os-3",
            "answer": "A",
            "explanation": "O disco é uma sequência linear de blocos fixos; o SO só lê/escreve blocos."
          },
          {
            "number": 4,
            "prompt": "O que o arquivo abstrai?",
            "options": [
              {
                "key": "A",
                "text": "O processador, as threads e a execução ativa."
              },
              {
                "key": "B",
                "text": "O disco e a localização física dos dados."
              },
              {
                "key": "C",
                "text": "A memória virtual e a paginação fixa usada."
              },
              {
                "key": "D",
                "text": "A rede e os protocolos de comunicação usados."
              }
            ],
            "type": "mc",
            "id": "os-4",
            "answer": "B",
            "explanation": "O arquivo esconde a localização física e a organização do disco."
          },
          {
            "number": 5,
            "prompt": "No UNIX/Linux, os nomes `maria`, `Maria` e `MARIA`:",
            "options": [
              {
                "key": "A",
                "text": "São o mesmo arquivo, independente de diretório."
              },
              {
                "key": "B",
                "text": "São três arquivos diferentes, com conteúdo independente."
              },
              {
                "key": "C",
                "text": "Só são diferentes se tiverem extensões distintas."
              },
              {
                "key": "D",
                "text": "Não são permitidos em nenhum desses sistemas."
              }
            ],
            "type": "mc",
            "id": "os-5",
            "answer": "B",
            "explanation": "UNIX diferencia maiúsculas de minúsculas."
          },
          {
            "number": 6,
            "prompt": "O padrão 8.3 significa:",
            "options": [
              {
                "key": "A",
                "text": "8 caracteres de nome e 3 caracteres de extensão."
              },
              {
                "key": "B",
                "text": "8 bits por caractere e 3 níveis de diretório."
              },
              {
                "key": "C",
                "text": "8 blocos de dados e 3 blocos de metadados."
              },
              {
                "key": "D",
                "text": "8 arquivos por diretório e 3 diretórios por disco."
              }
            ],
            "type": "mc",
            "id": "os-6",
            "answer": "A",
            "explanation": "8 caracteres de nome + 3 de extensão."
          },
          {
            "number": 7,
            "prompt": "Qual é o sistema de arquivos nativo das versões Windows NT/2000/XP/Vista/7/8, com nomes em Unicode?",
            "options": [
              {
                "key": "A",
                "text": "FAT-16."
              },
              {
                "key": "B",
                "text": "FAT-32."
              },
              {
                "key": "C",
                "text": "NTFS."
              },
              {
                "key": "D",
                "text": "exFAT."
              }
            ],
            "type": "mc",
            "id": "os-7",
            "answer": "C",
            "explanation": "NTFS é o sistema nativo da família Windows NT."
          },
          {
            "number": 8,
            "prompt": "Qual sistema da Microsoft é otimizado para *flash drives* e sistemas de arquivos grandes, sendo o único moderno da Microsoft que o OS X lê e escreve?",
            "options": [
              {
                "key": "A",
                "text": "NTFS."
              },
              {
                "key": "B",
                "text": "ReFS."
              },
              {
                "key": "C",
                "text": "exFAT."
              },
              {
                "key": "D",
                "text": "FAT-16."
              }
            ],
            "type": "mc",
            "id": "os-8",
            "answer": "C",
            "explanation": "exFAT é otimizado para flash e compatível com OS X."
          },
          {
            "number": 9,
            "prompt": "No UNIX, as extensões de arquivo:",
            "options": [
              {
                "key": "A",
                "text": "São impostas pelo próprio sistema operacional usado."
              },
              {
                "key": "B",
                "text": "São apenas convenção; o sistema não impõe."
              },
              {
                "key": "C",
                "text": "São obrigatórias e registradas pelo sistema usado."
              },
              {
                "key": "D",
                "text": "Só existem em arquivos binários executáveis usados."
              }
            ],
            "type": "mc",
            "id": "os-9",
            "answer": "B",
            "explanation": "No UNIX, extensão é convenção; o SO não a impõe."
          },
          {
            "number": 10,
            "prompt": "No Windows, o que acontece ao clicar duas vezes em `file.docx`?",
            "options": [
              {
                "key": "A",
                "text": "O arquivo é convertido automaticamente em texto simples agora."
              },
              {
                "key": "B",
                "text": "O Word abre o arquivo; a extensão registra programa."
              },
              {
                "key": "C",
                "text": "O arquivo é executado como se fosse um programa."
              },
              {
                "key": "D",
                "text": "O Windows recusa abrir qualquer arquivo com extensão hoje."
              }
            ],
            "type": "mc",
            "id": "os-10",
            "answer": "B",
            "explanation": "Windows associa a extensão a um programa proprietário."
          },
          {
            "number": 11,
            "prompt": "Qual estrutura de arquivo é usada por UNIX/Linux, OS X e Windows?",
            "options": [
              {
                "key": "A",
                "text": "Sequência de registros de tamanho fixo."
              },
              {
                "key": "B",
                "text": "Árvore de registros ordenada por chave."
              },
              {
                "key": "C",
                "text": "Sequência de bytes, interpretada pelos programas."
              },
              {
                "key": "D",
                "text": "Registros de tamanho variável, sem chave."
              }
            ],
            "type": "mc",
            "id": "os-11",
            "answer": "C",
            "explanation": "UNIX/Windows usam sequência de bytes; o programa interpreta."
          },
          {
            "number": 12,
            "prompt": "Qual é a principal vantagem da árvore de registros?",
            "options": [
              {
                "key": "A",
                "text": "Reduzir o espaço ocupado no disco rígido."
              },
              {
                "key": "B",
                "text": "Busca rápida por chave, sem ler o arquivo."
              },
              {
                "key": "C",
                "text": "Dispensar o uso de diretórios no sistema."
              },
              {
                "key": "D",
                "text": "Ser o modelo adotado por UNIX e Windows."
              }
            ],
            "type": "mc",
            "id": "os-12",
            "answer": "B",
            "explanation": "A árvore ordenada por chave permite busca rápida."
          },
          {
            "number": 13,
            "prompt": "Arquivos especiais de caracteres, no UNIX, modelam:",
            "options": [
              {
                "key": "A",
                "text": "Discos rígidos e unidades de armazenamento."
              },
              {
                "key": "B",
                "text": "Dispositivos seriais: terminais, impressoras e redes."
              },
              {
                "key": "C",
                "text": "Diretórios e estruturas do sistema usado."
              },
              {
                "key": "D",
                "text": "Arquivos executáveis, bibliotecas e módulos compilados."
              }
            ],
            "type": "mc",
            "id": "os-13",
            "answer": "B",
            "explanation": "Especiais de caracteres modelam dispositivos seriais de E/S."
          },
          {
            "number": 14,
            "prompt": "Qual é a função do número mágico no cabeçalho de um executável?",
            "options": [
              {
                "key": "A",
                "text": "Criptografar o código-fonte do programa inteiro usado."
              },
              {
                "key": "B",
                "text": "Identificar o arquivo como executável, evitando erros."
              },
              {
                "key": "C",
                "text": "Indicar o tamanho total do disco usado."
              },
              {
                "key": "D",
                "text": "Armazenar a senha do proprietário registrado atual."
              }
            ],
            "type": "mc",
            "id": "os-14",
            "answer": "B",
            "explanation": "O número mágico identifica o formato executável."
          },
          {
            "number": 15,
            "prompt": "Qual afirmação sobre acesso sequencial e acesso aleatório é correta?",
            "options": [
              {
                "key": "A",
                "text": "O sequencial rebobina; o aleatório usa o `seek`."
              },
              {
                "key": "B",
                "text": "O aleatório só lê do começo ao fim."
              },
              {
                "key": "C",
                "text": "O sequencial veio dos discos; o aleatório, das fitas."
              },
              {
                "key": "D",
                "text": "Ambos exigem ler todos os registros anteriores, sempre."
              }
            ],
            "type": "mc",
            "id": "os-15",
            "answer": "A",
            "explanation": "Sequencial pode rebobinar; aleatório usa `seek` e lê em qualquer ordem."
          },
          {
            "number": 16,
            "prompt": "Como funciona a flag de arquivamento usada em backup?",
            "options": [
              {
                "key": "A",
                "text": "O backup zera o bit; o SO o recoloca depois."
              },
              {
                "key": "B",
                "text": "O sistema zera o bit; o backup o recoloca depois."
              },
              {
                "key": "C",
                "text": "O bit indica que o arquivo é somente leitura."
              },
              {
                "key": "D",
                "text": "O bit apaga o arquivo logo depois do backup."
              }
            ],
            "type": "mc",
            "id": "os-16",
            "answer": "A",
            "explanation": "Backup zera; o SO recoloca o bit quando o arquivo muda."
          },
          {
            "number": 17,
            "prompt": "Por que a chamada `close` é importante?",
            "options": [
              {
                "key": "A",
                "text": "Libera a tabela interna e grava o último bloco."
              },
              {
                "key": "B",
                "text": "Criptografa o arquivo fechado no disco rígido atual."
              },
              {
                "key": "C",
                "text": "Renomeia o arquivo aberto no disco atual do sistema."
              },
              {
                "key": "D",
                "text": "Apaga o arquivo do disco, liberando espaço usado."
              }
            ],
            "type": "mc",
            "id": "os-17",
            "answer": "A",
            "explanation": "`close` libera a tabela interna e força a gravação do último bloco."
          },
          {
            "number": 18,
            "prompt": "No programa `copyfile`, por que `write` usa `rd_count` e não `BUF_SIZE`?",
            "options": [
              {
                "key": "A",
                "text": "O último `read` pode retornar menos de 4096."
              },
              {
                "key": "B",
                "text": "O `BUF_SIZE` é maior que o disco inteiro."
              },
              {
                "key": "C",
                "text": "O `rd_count` é o número do descritor aberto."
              },
              {
                "key": "D",
                "text": "O `write` não aceita buffer de dados usados."
              }
            ],
            "type": "mc",
            "id": "os-18",
            "answer": "A",
            "explanation": "O último `read` pode ser parcial; `rd_count` reflete os bytes reais."
          },
          {
            "number": 19,
            "prompt": "Um diretório de nível único:",
            "options": [
              {
                "key": "A",
                "text": "Contém todos os arquivos em um único diretório."
              },
              {
                "key": "B",
                "text": "É obrigatório em todos os sistemas modernos usados."
              },
              {
                "key": "C",
                "text": "Só existe em sistemas UNIX e Linux atuais."
              },
              {
                "key": "D",
                "text": "Impede a criação de arquivos novos no sistema."
              }
            ],
            "type": "mc",
            "id": "os-19",
            "answer": "A",
            "explanation": "Um único diretório contém todos os arquivos."
          },
          {
            "number": 20,
            "prompt": "O que a chamada `open` faz?",
            "options": [
              {
                "key": "A",
                "text": "Cria o arquivo sem dados e com atributos."
              },
              {
                "key": "B",
                "text": "Carrega atributos e endereços de disco na memória."
              },
              {
                "key": "C",
                "text": "Remove o arquivo e libera espaço no disco."
              },
              {
                "key": "D",
                "text": "Renomeia o arquivo no disco, mantendo os dados."
              }
            ],
            "type": "mc",
            "id": "os-20",
            "answer": "B",
            "explanation": "`open` carrega atributos e endereços para a memória."
          }
        ]
      },
      {
        "id": "vf",
        "title": "Verdadeiro ou falso",
        "type": "tf",
        "range": "21–30",
        "questions": [
          {
            "number": 21,
            "prompt": "Um arquivo desaparece automaticamente quando o processo que o criou termina.",
            "type": "tf",
            "id": "os-21",
            "answer": false,
            "explanation": "O arquivo persiste até o proprietário removê-lo explicitamente."
          },
          {
            "number": 22,
            "prompt": "No UNIX, as extensões são impostas pelo sistema operacional; no Windows, são apenas convenção.",
            "type": "tf",
            "id": "os-22",
            "answer": false,
            "explanation": "É o contrário: no UNIX é convenção; no Windows há significado registrado."
          },
          {
            "number": 23,
            "prompt": "Um arquivo pode ser visto como um espaço de endereçamento que modela o disco, e não a RAM.",
            "type": "tf",
            "id": "os-23",
            "answer": true,
            "explanation": "O arquivo modela o disco, não a RAM."
          },
          {
            "number": 24,
            "prompt": "Nenhum sistema de propósito geral atual usa a sequência de registros de tamanho fixo como estrutura primária.",
            "type": "tf",
            "id": "os-24",
            "answer": true,
            "explanation": "Registros fixos vêm de mainframes antigos; não são estrutura primária atual."
          },
          {
            "number": 25,
            "prompt": "Arquivos binários podem ser impressos diretamente e produzem texto legível.",
            "type": "tf",
            "id": "os-25",
            "answer": false,
            "explanation": "Imprimir binário produz “lixo” incompreensível."
          },
          {
            "number": 26,
            "prompt": "Todo sistema operacional deve reconhecer pelo menos um tipo de arquivo: o seu próprio executável.",
            "type": "tf",
            "id": "os-26",
            "answer": true,
            "explanation": "Todo SO reconhece ao menos o próprio formato executável."
          },
          {
            "number": 27,
            "prompt": "No acesso sequencial, é possível voltar ao início do arquivo (rebobinar).",
            "type": "tf",
            "id": "os-27",
            "answer": true,
            "explanation": "O acesso sequencial permite rebobinar."
          },
          {
            "number": 28,
            "prompt": "A flag de arquivamento é zerada pelo programa de backup e recolocada pelo sistema operacional quando o arquivo é modificado.",
            "type": "tf",
            "id": "os-28",
            "answer": true,
            "explanation": "É exatamente o funcionamento descrito no guia."
          },
          {
            "number": 29,
            "prompt": "A chamada `read` retorna 0 no fim do arquivo, e o laço do `copyfile` termina.",
            "type": "tf",
            "id": "os-29",
            "answer": true,
            "explanation": "`read` retorna 0 no fim do arquivo; o laço encerra."
          },
          {
            "number": 30,
            "prompt": "Um diretório não é um arquivo; é apenas uma lista mantida fora do sistema de arquivos.",
            "type": "tf",
            "id": "os-30",
            "answer": false,
            "explanation": "Diretórios também são arquivos do sistema."
          }
        ]
      },
      {
        "id": "short",
        "title": "Resposta curta",
        "type": "short",
        "range": "31–40",
        "questions": [
          {
            "number": 31,
            "prompt": "Cite os três requisitos do armazenamento de longo prazo.",
            "type": "short",
            "id": "os-31",
            "answer": "Capacidade (armazenar muita informação), persistência (sobreviver ao término do processo) e compartilhamento (vários processos acessarem ao mesmo tempo)."
          },
          {
            "number": 32,
            "prompt": "Qual é a diferença entre processo, arquivo e sistema de arquivos?",
            "type": "short",
            "id": "os-32",
            "answer": "Processo é o programa em execução, que cria e usa arquivos e desaparece ao terminar. Arquivo é a unidade lógica de informação persistente, que sobrevive ao processo e é acessada pelo nome. Sistema de arquivos é a parte do SO que estrutura, nomeia, acessa, protege, implementa e gerencia os arquivos."
          },
          {
            "number": 33,
            "prompt": "O que é o padrão 8.3 e qual sistema de arquivos o usava?",
            "type": "short",
            "id": "os-33",
            "answer": "Padrão de nome com 1 a 8 caracteres e extensão opcional de 1 a 3 caracteres. Era usado pelo FAT-16 (MS-DOS, Windows 95 e 98)."
          },
          {
            "number": 34,
            "prompt": "Explique, em uma frase para cada, a diferença entre FAT-16, FAT-32, NTFS, ReFS e exFAT.",
            "type": "short",
            "id": "os-34",
            "answer": "FAT-16: usado por MS-DOS/Windows 95/98, nomes 8.3. FAT-32: extensão do FAT-16 (Windows 98), muito parecido. NTFS: nativo da família Windows NT, mais avançado, nomes em Unicode. ReFS: *Resilient File System*, segundo sistema do Windows 8, voltado a servidores. exFAT: extensão do FAT-32 otimizada para flash drives e sistemas grandes; único moderno da Microsoft que o OS X lê e escreve."
          },
          {
            "number": 35,
            "prompt": "Quais são as três estruturas de arquivo? Qual delas UNIX/Windows usam?",
            "type": "short",
            "id": "os-35",
            "answer": "(a) Sequência de bytes; (b) sequência de registros de tamanho fixo; (c) árvore de registros. UNIX/Linux, OS X e Windows usam sequência de bytes."
          },
          {
            "number": 36,
            "prompt": "Para que serve o número mágico de um executável?",
            "type": "short",
            "id": "os-36",
            "answer": "Identificar o arquivo como executável e evitar que algo fora do formato seja executado por acidente."
          },
          {
            "number": 37,
            "prompt": "Diferencie arquivo regular, diretório, arquivo especial de caracteres e arquivo especial de blocos.",
            "type": "short",
            "id": "os-37",
            "answer": "Regular: contém informação do usuário, ASCII ou binário. Diretório: arquivo do sistema que mantém a estrutura do sistema de arquivos. Especial de caracteres: modela dispositivos de E/S seriais (terminal, impressora, rede). Especial de blocos: modela discos. Os especiais de caracteres e de blocos são do UNIX."
          },
          {
            "number": 38,
            "prompt": "O que são metadados? Cite cinco atributos de arquivo.",
            "type": "short",
            "id": "os-38",
            "answer": "Metadados são informações extras associadas ao arquivo, além do nome e dos dados. Exemplos: proteção, senha, criador, proprietário, somente leitura, oculto, sistema, arquivamento, ASCII/binário, acesso aleatório, temporário, travamento, tamanho do registro, posição/tamanho da chave, datas de criação/acesso/alteração, tamanho atual e tamanho máximo."
          },
          {
            "number": 39,
            "prompt": "O que faz a chamada `seek`?",
            "type": "short",
            "id": "os-39",
            "answer": "Reposiciona o ponteiro do arquivo para acesso aleatório; a leitura ou escrita seguinte ocorre a partir dali."
          },
          {
            "number": 40,
            "prompt": "Por que `close` é importante e o que é um descritor de arquivo?",
            "type": "short",
            "id": "os-40",
            "answer": "`close` libera espaço na tabela interna (o SO limita o número de arquivos abertos por processo) e força a escrita do último bloco, mesmo que não esteja cheio. Descritor de arquivo é um pequeno inteiro devolvido por `open`/`create` que identifica o arquivo aberto; o valor `-1` indica falha."
          }
        ]
      },
      {
        "id": "disc",
        "title": "Discursivas",
        "type": "disc",
        "range": "41–50",
        "questions": [
          {
            "number": 41,
            "prompt": "Explique por que os sistemas de arquivos existem, relacionando os três problemas do espaço de endereçamento com os três requisitos do armazenamento de longo prazo.",
            "type": "disc",
            "id": "os-41",
            "answer": "O espaço de endereçamento de um processo tem capacidade limitada, perde a informação quando o processo termina e só permite acesso por aquele processo. Para resolver isso, o armazenamento de longo prazo precisa de capacidade, persistência e compartilhamento. O sistema de arquivos e o conceito de arquivo fornecem essas três propriedades, abstraindo o disco e permitindo nomear, proteger e compartilhar a informação."
          },
          {
            "number": 42,
            "prompt": "Explique como o arquivo é uma abstração do disco. O que ele esconde do usuário e do programador?",
            "type": "disc",
            "id": "os-42",
            "answer": "O arquivo é uma abstração porque o usuário e o programador enxergam nome, conteúdo, operações e proteção, sem conhecer blocos, setores, endereços físicos, alocação de espaço livre ou tamanho de bloco. Assim como o processo abstrai o processador e o espaço de endereçamento abstrai a memória, o arquivo abstrai o disco. O SO e o sistema de arquivos traduzem as operações lógicas (`read`, `write`, `seek`) em operações físicas de bloco."
          },
          {
            "number": 43,
            "prompt": "Compare as regras de nomeação de UNIX, MS-DOS e Windows, incluindo maiúsculas/minúsculas, padrão 8.3 e extensões.",
            "type": "disc",
            "id": "os-43",
            "answer": "UNIX: diferencia maiúsculas de minúsculas (`maria`, `Maria`, `MARIA` são arquivos distintos); extensão é convenção, o usuário decide o tamanho e pode haver várias (`homepage.html.zip`). MS-DOS: não diferencia maiúsculas de minúsculas; usa o padrão 8.3 (1–8 caracteres + extensão de 1–3); FAT-16. Windows: não diferencia maiúsculas de minúsculas; é consciente das extensões e registra um programa proprietário para cada uma; usa NTFS com nomes em Unicode e nomes longos; ainda suporta FAT, hoje obsoleto."
          },
          {
            "number": 44,
            "prompt": "Descreva as três estruturas de arquivo, com vantagens, limitações e exemplos de uso.",
            "type": "disc",
            "id": "os-44",
            "answer": "Sequência de bytes: máxima flexibilidade, o SO não interpreta o conteúdo, o significado fica por conta dos programas; usado por UNIX/Linux, OS X e Windows. Sequência de registros de tamanho fixo: leitura e escrita por registro; veio dos cartões perfurados de 80 colunas e impressoras de 132 colunas; nenhum sistema de propósito geral atual usa como estrutura primária. Árvore de registros: registros de tamanhos variados, com campo-chave em posição fixa e árvore ordenada pela chave; busca rápida sem ler o arquivo todo; usada em alguns mainframes para dados comerciais."
          },
          {
            "number": 45,
            "prompt": "Diferencie arquivos ASCII e binários. Explique as cinco seções de um executável UNIX e o papel do número mágico.",
            "type": "disc",
            "id": "os-45",
            "answer": "ASCII: linhas de texto, pode ser exibido, impresso e editado; facilita *pipelines*; problema: linhas de tamanhos variados e convenções de fim de linha diferentes (CR, LF ou CRLF). Binário: todo o resto; a estrutura interna é conhecida pelos programas; imprimir produz lixo. Executável UNIX: (1) cabeçalho com número mágico, tamanhos, ponto de entrada e flags; (2) texto (código); (3) dados; (4) bits de realocação; (5) tabela de símbolos para depuração. O número mágico identifica o formato e evita execução acidental de algo inválido."
          },
          {
            "number": 46,
            "prompt": "Compare acesso sequencial e acesso aleatório, com exemplos de uso e a função do `seek`.",
            "type": "disc",
            "id": "os-46",
            "answer": "Acesso sequencial: lê bytes/registros em ordem, do começo, sem pular; pode rebobinar; é conveniente para fita magnética e para ler um texto do início ao fim. Acesso aleatório: lê em qualquer ordem ou acessa registros pela chave; surgiu com os discos; exemplo: banco de dados de reservas de voo, sem ler os registros dos outros voos. `seek` reposiciona o ponteiro para que a leitura/escrita continue dali."
          },
          {
            "number": 47,
            "prompt": "Explique o que são atributos de arquivo e como a flag de arquivamento ajuda o backup. Cite outros atributos ligados à proteção.",
            "type": "disc",
            "id": "os-47",
            "answer": "Atributos são metadados: informações extras sobre o arquivo, como proteção, senha, criador, proprietário, flags, datas e tamanhos. A flag de arquivamento é zerada pelo backup e recolocada pelo SO quando o arquivo é modificado; assim o backup sabe quais arquivos precisam ser salvos. Atributos de proteção: proteção, senha, criador, proprietário e flag somente leitura."
          },
          {
            "number": 48,
            "prompt": "Descreva o funcionamento do programa `copyfile`, explicando `argc`, `argv`, descritores, buffer, `rd_count`, fim de arquivo e códigos de saída.",
            "type": "disc",
            "id": "os-48",
            "answer": "`argc` é a quantidade de argumentos na linha de comando, incluindo o nome do programa; deve ser 3 (`copyfile`, origem, destino). `argv` é o vetor de ponteiros (`argv[0]`, `argv[1]`, `argv[2]`). O programa abre a origem com `open` e cria o destino com `creat`; os descritores `in_fd` e `out_fd` são inteiros pequenos e valem `-1` em caso de falha. O laço lê até `BUF_SIZE` (4096) bytes para o buffer; `rd_count` é a quantidade realmente lida; se for menor ou igual a 0, o laço termina (0 = fim de arquivo). A escrita usa `rd_count` porque o último `read` pode ser parcial. `close` fecha os dois arquivos. Códigos de saída: 0 = sucesso; 1 = erro de sintaxe (número errado de argumentos); 2, 3, 4 e 5 indicam erros em diferentes etapas (abrir origem, criar destino, escrever e última leitura)."
          },
          {
            "number": 49,
            "prompt": "Explique o que é um diretório de nível único, suas vantagens e por que o CDC 6600 é um exemplo curioso.",
            "type": "disc",
            "id": "os-49",
            "answer": "Diretório de nível único é aquele em que todos os arquivos ficam em um único diretório, às vezes chamado de raiz. Era comum nos primeiros PCs, com um usuário só. Vantagens: simplicidade e localização rápida, pois há um único lugar para procurar. O CDC 6600, primeiro supercomputador do mundo, também usava um único diretório mesmo com muitos usuários, para manter o software simples."
          },
          {
            "number": 50,
            "prompt": "Por que o programa `copyfile` consegue copiar um arquivo sem conhecer a organização física do disco? Relacione com a abstração do sistema de arquivos.",
            "type": "disc",
            "id": "os-50",
            "answer": "Porque o programa usa apenas as chamadas lógicas `open`, `read`, `write` e `close`, com descritores de arquivo. Ele não sabe onde os blocos estão no disco, qual é o tamanho do bloco, como o espaço livre é gerenciado ou como o arquivo está alocado. O SO e o sistema de arquivos traduzem essas operações para os blocos físicos. É a abstração do arquivo funcionando: o programa enxerga um fluxo de bytes, não o hardware.\n\n---\n\n**Fim do questionário.**"
          }
        ]
      }
    ]
  },
  "si": {
    "id": "si",
    "label": "Segurança da Informação",
    "title": "Segurança de Redes",
    "subtitle": "Firewalls, IDS/IPS, honeypot, NGFW e NAC",
    "description": "Defesa em profundidade, detecção e controle de acesso.",
    "sections": [
      {
        "id": "mc",
        "title": "Múltipla escolha",
        "type": "mc",
        "range": "1–20",
        "questions": [
          {
            "number": 1,
            "prompt": "O que é defesa em profundidade?",
            "options": [
              {
                "key": "A",
                "text": "Várias camadas; se uma falha, a próxima segura."
              },
              {
                "key": "B",
                "text": "Um único firewall forte no perímetro da rede."
              },
              {
                "key": "C",
                "text": "Antivírus instalado apenas nos servidores da rede interna."
              },
              {
                "key": "D",
                "text": "Criptografia aplicada a todo o tráfego da rede."
              }
            ],
            "type": "mc",
            "id": "si-1",
            "answer": "A",
            "explanation": "Defesa em profundidade = várias camadas independentes."
          },
          {
            "number": 2,
            "prompt": "Qual é a função principal de um firewall?",
            "options": [
              {
                "key": "A",
                "text": "Remover malwares dos computadores de toda a empresa."
              },
              {
                "key": "B",
                "text": "Filtrar o tráfego entre redes por regras definidas."
              },
              {
                "key": "C",
                "text": "Armazenar cópias de segurança dos arquivos da empresa."
              },
              {
                "key": "D",
                "text": "Criptografar as mensagens de e-mail enviadas pela empresa."
              }
            ],
            "type": "mc",
            "id": "si-2",
            "answer": "B",
            "explanation": "Firewall filtra o tráfego entre redes por regras."
          },
          {
            "number": 3,
            "prompt": "Como as regras de um firewall são avaliadas?",
            "options": [
              {
                "key": "A",
                "text": "De baixo para cima; vale a última que combina."
              },
              {
                "key": "B",
                "text": "Em ordem aleatória, a cada pacote recebido hoje."
              },
              {
                "key": "C",
                "text": "De cima para baixo; vale a primeira que combina."
              },
              {
                "key": "D",
                "text": "Todas aplicadas ao mesmo tempo, sem ordem definida."
              }
            ],
            "type": "mc",
            "id": "si-3",
            "answer": "C",
            "explanation": "Regras são lidas de cima para baixo; a primeira que combina vale."
          },
          {
            "number": 4,
            "prompt": "O que significa “negar tudo por padrão” em um firewall?",
            "options": [
              {
                "key": "A",
                "text": "Negar tudo por padrão; liberar só o necessário."
              },
              {
                "key": "B",
                "text": "Permitir tudo por padrão; negar exceções conhecidas hoje."
              },
              {
                "key": "C",
                "text": "Negar apenas os malwares já conhecidos pela empresa."
              },
              {
                "key": "D",
                "text": "Negar para sempre todo o tráfego de saída."
              }
            ],
            "type": "mc",
            "id": "si-4",
            "answer": "A",
            "explanation": "Negar por padrão e liberar só o necessário é menor privilégio."
          },
          {
            "number": 5,
            "prompt": "Qual é a característica de um firewall *stateful* (com estado)?",
            "options": [
              {
                "key": "A",
                "text": "Decide só pelo cabeçalho de cada pacote, sem memória."
              },
              {
                "key": "B",
                "text": "Analisa cabeçalho e estado; só libera respostas pedidas dentro."
              },
              {
                "key": "C",
                "text": "Analisa apenas o conteúdo da aplicação usada na rede."
              },
              {
                "key": "D",
                "text": "Só funciona com tráfego criptografado por TLS na rede."
              }
            ],
            "type": "mc",
            "id": "si-5",
            "answer": "B",
            "explanation": "Stateful mantém o estado da conexão e só libera respostas solicitadas."
          },
          {
            "number": 6,
            "prompt": "O que faz um servidor proxy?",
            "options": [
              {
                "key": "A",
                "text": "Conecta o computador diretamente ao site, sem intermediários."
              },
              {
                "key": "B",
                "text": "Instala antivírus no computador de cada usuário hoje."
              },
              {
                "key": "C",
                "text": "Intermediário que faz pedidos no lugar do usuário."
              },
              {
                "key": "D",
                "text": "Resolve nomes de domínio para endereços IP usados."
              }
            ],
            "type": "mc",
            "id": "si-6",
            "answer": "C",
            "explanation": "Proxy é intermediário e permite filtro, log e cache."
          },
          {
            "number": 7,
            "prompt": "Qual é a principal limitação do proxy em relação ao HTTPS?",
            "options": [
              {
                "key": "A",
                "text": "O HTTPS é criptografado; sem TLS interceptado, nada aparece."
              },
              {
                "key": "B",
                "text": "O proxy sempre consegue ler o conteúdo do HTTPS."
              },
              {
                "key": "C",
                "text": "O HTTPS não pode passar por um proxy algum."
              },
              {
                "key": "D",
                "text": "O proxy descriptografa o HTTPS sem certificado da empresa."
              }
            ],
            "type": "mc",
            "id": "si-7",
            "answer": "A",
            "explanation": "HTTPS é criptografado; sem interceptação TLS o conteúdo fica ilegível."
          },
          {
            "number": 8,
            "prompt": "Como funciona a arquitetura Dual Homed Host?",
            "options": [
              {
                "key": "A",
                "text": "Um servidor com uma placa e encaminhamento ligado."
              },
              {
                "key": "B",
                "text": "Um servidor com duas placas e encaminhamento desligado."
              },
              {
                "key": "C",
                "text": "Dois roteadores com uma DMZ entre eles na rede."
              },
              {
                "key": "D",
                "text": "Uma rede apenas sem fio, sem firewall algum."
              }
            ],
            "type": "mc",
            "id": "si-8",
            "answer": "B",
            "explanation": "Duas placas, encaminhamento desligado, passagem só via serviço/proxy."
          },
          {
            "number": 9,
            "prompt": "Quais são os componentes da arquitetura Screened Host?",
            "options": [
              {
                "key": "A",
                "text": "Roteador de filtragem na internet + bastion interno."
              },
              {
                "key": "B",
                "text": "Dois filtros de rede e uma DMZ ampla."
              },
              {
                "key": "C",
                "text": "Um único servidor com duas placas de rede."
              },
              {
                "key": "D",
                "text": "Apenas um servidor proxy, sem filtros extras na rede."
              }
            ],
            "type": "mc",
            "id": "si-9",
            "answer": "A",
            "explanation": "Roteador de filtragem + bastion dentro da rede interna."
          },
          {
            "number": 10,
            "prompt": "O que caracteriza a arquitetura Screened Subnet?",
            "options": [
              {
                "key": "A",
                "text": "Um servidor com duas placas de rede distintas."
              },
              {
                "key": "B",
                "text": "Um roteador e um bastion dentro da rede interna."
              },
              {
                "key": "C",
                "text": "Uma DMZ entre dois filtros: externo e interno."
              },
              {
                "key": "D",
                "text": "Apenas VLANs, sem firewall de perímetro na rede."
              }
            ],
            "type": "mc",
            "id": "si-10",
            "answer": "C",
            "explanation": "DMZ entre filtro externo e filtro interno."
          },
          {
            "number": 11,
            "prompt": "Sobre segmentação de redes, qual afirmação é correta?",
            "options": [
              {
                "key": "A",
                "text": "É obrigatório ter mais de um provedor de internet."
              },
              {
                "key": "B",
                "text": "Só é possível com separação física dos computadores."
              },
              {
                "key": "C",
                "text": "VLANs, sub-redes e zonas separam setores com um link."
              },
              {
                "key": "D",
                "text": "Segmentar a rede desativa o firewall do perímetro inteiro."
              }
            ],
            "type": "mc",
            "id": "si-11",
            "answer": "C",
            "explanation": "VLANs, sub-redes e zonas separam setores com um só link de saída."
          },
          {
            "number": 12,
            "prompt": "Qual é a diferença fundamental entre IDS e IPS?",
            "options": [
              {
                "key": "A",
                "text": "O IDS detecta e avisa; o IPS bloqueia direto."
              },
              {
                "key": "B",
                "text": "O IDS bloqueia; o IPS apenas avisa da ameaça."
              },
              {
                "key": "C",
                "text": "Ambos apenas avisam, sem bloquear nada da rede hoje."
              },
              {
                "key": "D",
                "text": "Ambos são antivírus de rede comuns hoje em dia."
              }
            ],
            "type": "mc",
            "id": "si-12",
            "answer": "A",
            "explanation": "IDS alerta; IPS fica em linha e bloqueia."
          },
          {
            "number": 13,
            "prompt": "O que é um falso negativo em detecção de intrusões?",
            "options": [
              {
                "key": "A",
                "text": "Um alarme para algo que não era ataque."
              },
              {
                "key": "B",
                "text": "Um ataque real que passou sem ser detectado."
              },
              {
                "key": "C",
                "text": "Um bloqueio de tráfego legítimo pelo sistema usado."
              },
              {
                "key": "D",
                "text": "Um log de auditoria cheio de eventos recentes."
              }
            ],
            "type": "mc",
            "id": "si-13",
            "answer": "B",
            "explanation": "Falso negativo = ataque real não detectado; é o mais perigoso."
          },
          {
            "number": 14,
            "prompt": "Qual é a principal fraqueza da detecção por assinaturas?",
            "options": [
              {
                "key": "A",
                "text": "Gera muitos falsos positivos todos os dias."
              },
              {
                "key": "B",
                "text": "Precisa aprender o comportamento normal da rede."
              },
              {
                "key": "C",
                "text": "Não pega ataques novos, como zero-day recentes."
              },
              {
                "key": "D",
                "text": "Só detecta regras de política da empresa."
              }
            ],
            "type": "mc",
            "id": "si-14",
            "answer": "C",
            "explanation": "Assinaturas só reconhecem ataques conhecidos."
          },
          {
            "number": 15,
            "prompt": "Qual é a principal fraqueza da detecção por anomalias?",
            "options": [
              {
                "key": "A",
                "text": "Gera mais falsos positivos e aprende o normal."
              },
              {
                "key": "B",
                "text": "Só detecta ataques já conhecidos pelo catálogo usado."
              },
              {
                "key": "C",
                "text": "Só detecta regras escritas na política interna usada."
              },
              {
                "key": "D",
                "text": "Não consegue detectar ataques inéditos jamais vistos antes."
              }
            ],
            "type": "mc",
            "id": "si-15",
            "answer": "A",
            "explanation": "Anomalias geram mais falsos positivos e exigem aprendizado do normal."
          },
          {
            "number": 16,
            "prompt": "Qual é a diferença entre HIDS/HIPS e NIDS/NIPS?",
            "options": [
              {
                "key": "A",
                "text": "O HIDS vê pacotes; o NIDS vê arquivos locais."
              },
              {
                "key": "B",
                "text": "O HIDS vê arquivos e processos; o NIDS, pacotes."
              },
              {
                "key": "C",
                "text": "Ambos só veem tráfego criptografado por TLS na rede."
              },
              {
                "key": "D",
                "text": "Ambos são firewalls de perímetro da rede usada hoje."
              }
            ],
            "type": "mc",
            "id": "si-16",
            "answer": "B",
            "explanation": "HIDS vê o host; NIDS vê os pacotes da rede."
          },
          {
            "number": 17,
            "prompt": "Qual é a diferença entre honeypot e honeynet?",
            "options": [
              {
                "key": "A",
                "text": "Honeypot é uma rede de iscas; honeynet, uma isca única."
              },
              {
                "key": "B",
                "text": "Ambos são firewalls da rede interna da empresa usada."
              },
              {
                "key": "C",
                "text": "Honeypot é uma isca; honeynet é uma rede de iscas."
              },
              {
                "key": "D",
                "text": "Honeypot é um servidor de produção real da empresa."
              }
            ],
            "type": "mc",
            "id": "si-17",
            "answer": "C",
            "explanation": "Honeypot é uma isca; honeynet é uma rede de iscas."
          },
          {
            "number": 18,
            "prompt": "O que um NGFW faz que um firewall básico não faz?",
            "options": [
              {
                "key": "A",
                "text": "Entende aplicação e usuário, com IPS e DPI."
              },
              {
                "key": "B",
                "text": "Só analisa IP, porta e protocolo do pacote."
              },
              {
                "key": "C",
                "text": "Só executa antivírus no tráfego que passa hoje."
              },
              {
                "key": "D",
                "text": "Só cria VPNs para acessos remotos feitos hoje."
              }
            ],
            "type": "mc",
            "id": "si-18",
            "answer": "A",
            "explanation": "NGFW entende aplicação/usuário, tem IPS e DPI."
          },
          {
            "number": 19,
            "prompt": "O que é DPI (Deep Packet Inspection)?",
            "options": [
              {
                "key": "A",
                "text": "Inspeção que lê apenas o cabeçalho do pacote."
              },
              {
                "key": "B",
                "text": "Inspeção que analisa o conteúdo (payload) do pacote."
              },
              {
                "key": "C",
                "text": "Um método de criptografar o tráfego usado hoje."
              },
              {
                "key": "D",
                "text": "Um bloqueio total do HTTPS da rede usada."
              }
            ],
            "type": "mc",
            "id": "si-19",
            "answer": "B",
            "explanation": "DPI inspeciona o payload, não só o cabeçalho."
          },
          {
            "number": 20,
            "prompt": "Qual é o objetivo do NAC?",
            "options": [
              {
                "key": "A",
                "text": "Apenas distribuir endereços IP na rede da empresa."
              },
              {
                "key": "B",
                "text": "Apenas filtrar os e-mails recebidos pela empresa hoje."
              },
              {
                "key": "C",
                "text": "Controlar quem e o que entra na rede."
              },
              {
                "key": "D",
                "text": "Apenas criptografar o Wi-Fi da empresa inteira usada."
              }
            ],
            "type": "mc",
            "id": "si-20",
            "answer": "C",
            "explanation": "NAC controla acesso e pode checar a postura do dispositivo."
          }
        ]
      },
      {
        "id": "vf",
        "title": "Verdadeiro ou falso",
        "type": "tf",
        "range": "21–30",
        "questions": [
          {
            "number": 21,
            "prompt": "Um firewall protege contra tudo e garante que todo o conteúdo que passa por ele é inofensivo.",
            "type": "tf",
            "id": "si-21",
            "answer": false,
            "explanation": "O firewall controla por onde o tráfego passa; não garante que o conteúdo é inofensivo."
          },
          {
            "number": 22,
            "prompt": "Um firewall *stateless* lembra o estado das conexões e só permite respostas a conexões iniciadas de dentro.",
            "type": "tf",
            "id": "si-22",
            "answer": false,
            "explanation": "Quem lembra o estado é o *stateful*; o *stateless* não tem memória."
          },
          {
            "number": 23,
            "prompt": "Um proxy pode esconder os endereços internos e guardar páginas já baixadas em cache.",
            "type": "tf",
            "id": "si-23",
            "answer": true,
            "explanation": "São funções típicas do proxy."
          },
          {
            "number": 24,
            "prompt": "Um proxy consegue inspecionar o conteúdo de HTTPS sem fazer interceptação de TLS.",
            "type": "tf",
            "id": "si-24",
            "answer": false,
            "explanation": "Sem interceptação de TLS, o proxy não vê o conteúdo do HTTPS."
          },
          {
            "number": 25,
            "prompt": "No Dual Homed Host, o encaminhamento de pacotes fica ligado para permitir a passagem direta entre as duas placas.",
            "type": "tf",
            "id": "si-25",
            "answer": false,
            "explanation": "O encaminhamento fica desligado; a passagem depende de um serviço/proxy."
          },
          {
            "number": 26,
            "prompt": "O IDS costuma ser passivo: recebe uma cópia do tráfego e não atrapalha a rede.",
            "type": "tf",
            "id": "si-26",
            "answer": true,
            "explanation": "O IDS costuma receber cópia do tráfego, sem ficar no caminho."
          },
          {
            "number": 27,
            "prompt": "Um falso positivo do IPS pode bloquear tráfego legítimo.",
            "type": "tf",
            "id": "si-27",
            "answer": true,
            "explanation": "Falso positivo do IPS pode bloquear tráfego legítimo."
          },
          {
            "number": 28,
            "prompt": "Um honeypot tem usuários legítimos, por isso qualquer acesso a ele é considerado normal.",
            "type": "tf",
            "id": "si-28",
            "answer": false,
            "explanation": "Ninguém legítimo precisa usar o honeypot; qualquer acesso é suspeito."
          },
          {
            "number": 29,
            "prompt": "Um NGFW consegue identificar qual aplicação está sendo usada mesmo quando várias delas trafegam na porta 443.",
            "type": "tf",
            "id": "si-29",
            "answer": true,
            "explanation": "O NGFW identifica aplicações mesmo na mesma porta."
          },
          {
            "number": 30,
            "prompt": "UTM e NGFW são equipamentos necessariamente incompatíveis e não podem coexistir.",
            "type": "tf",
            "id": "si-30",
            "answer": false,
            "explanation": "São eixos diferentes; muitos UTMs têm recursos de NGFW e vice-versa."
          }
        ]
      },
      {
        "id": "short",
        "title": "Resposta curta",
        "type": "short",
        "range": "31–40",
        "questions": [
          {
            "number": 31,
            "prompt": "O que é defesa em profundidade? Cite três camadas estudadas.",
            "type": "short",
            "id": "si-31",
            "answer": "É colocar várias camadas de proteção para que, se uma falhar, a próxima ainda segure o ataque. Exemplos: firewall, IDS/IPS, honeypot, NGFW/UTM e NAC."
          },
          {
            "number": 32,
            "prompt": "O que é “negar tudo por padrão” e por que é uma boa prática?",
            "type": "short",
            "id": "si-32",
            "answer": "Negar todo o tráfego por padrão e liberar apenas o que for necessário. É uma boa prática porque aplica o princípio do menor privilégio e reduz a superfície de ataque."
          },
          {
            "number": 33,
            "prompt": "Diferencie firewall *stateless* de firewall *stateful*.",
            "type": "short",
            "id": "si-33",
            "answer": "*Stateless* decide apenas pelo cabeçalho de cada pacote (IP, porta, protocolo), sem memória, e é rápido e simples, mas esquece o contexto. *Stateful* analisa o cabeçalho e o estado da conexão, lembrando quem saiu e só deixando voltar respostas de conexões iniciadas de dentro."
          },
          {
            "number": 34,
            "prompt": "O que um proxy faz? Cite uma vantagem de segurança e uma limitação.",
            "type": "short",
            "id": "si-34",
            "answer": "O proxy é um intermediário: o computador pede ao proxy, e o proxy faz o pedido em nome dele. Vantagem: esconde os endereços internos, filtra conteúdo, registra acessos e faz cache. Limitação: HTTPS é criptografado e, sem interceptação de TLS, o proxy não vê o conteúdo; também pode virar gargalo ou ponto único de falha, e aplicações que não usam o proxy podem escapar do controle."
          },
          {
            "number": 35,
            "prompt": "O que é uma DMZ e por que servidores públicos costumam ficar nela?",
            "type": "short",
            "id": "si-35",
            "answer": "DMZ é uma sub-rede intermediária entre dois filtros: um externo, do lado da internet, e um interno, do lado da rede da empresa. Servidores públicos (site, e-mail, DNS) ficam na DMZ para que, se forem invadidos, o atacante ainda precise atravessar o filtro interno para chegar aos dados privados."
          },
          {
            "number": 36,
            "prompt": "Diferencie IDS e IPS em uma frase cada.",
            "type": "short",
            "id": "si-36",
            "answer": "IDS: vê e avisa, normalmente de forma passiva, recebendo uma cópia do tráfego. IPS: fica em linha, vê e age, podendo descartar pacotes, encerrar conexões e bloquear origens."
          },
          {
            "number": 37,
            "prompt": "Diferencie falso positivo de falso negativo. Qual é o mais perigoso?",
            "type": "short",
            "id": "si-37",
            "answer": "Falso positivo é um alarme para algo que não era ataque. Falso negativo é um ataque real que passa sem ser detectado. O falso negativo é o mais perigoso, porque a ameaça entra sem aviso."
          },
          {
            "number": 38,
            "prompt": "Diferencie honeypot de honeynet.",
            "type": "short",
            "id": "si-38",
            "answer": "Honeypot é um sistema-isca, sem valor real, isolado e monitorado; como ninguém legítimo precisa usá-lo, qualquer acesso é suspeito. Honeynet é uma rede inteira de honeypots, simulando um ambiente real, que permite observar movimentação lateral, varreduras e a cadeia completa do ataque."
          },
          {
            "number": 39,
            "prompt": "O que é DPI e por que o HTTPS dificulta a inspeção?",
            "type": "short",
            "id": "si-39",
            "answer": "DPI é a inspeção que olha além do cabeçalho e analisa o conteúdo (payload) do pacote, permitindo reconhecer aplicações, malware e vazamento de dados. O HTTPS dificulta porque o conteúdo está criptografado por TLS e ilegível; para inspecionar, é preciso descriptografar e recriptografar (inspeção TLS), o que consome processamento, tem implicações de privacidade e pode falhar com *certificate pinning*."
          },
          {
            "number": 40,
            "prompt": "O que é NAC? Diferencie autenticar o usuário de verificar a conformidade do dispositivo.",
            "type": "short",
            "id": "si-40",
            "answer": "NAC (Network Access Control) controla quem e o que pode se conectar à rede e com qual nível de acesso, seguindo políticas. Autenticar é provar quem é o usuário (usuário e senha, certificado, MFA). Verificar conformidade (postura) é checar como está o dispositivo: antivírus ativo, sistema atualizado, firewall local ligado. Um usuário legítimo pode estar com um notebook infectado: a identidade está correta, mas o dispositivo é um risco."
          }
        ]
      },
      {
        "id": "disc",
        "title": "Discursivas",
        "type": "disc",
        "range": "41–50",
        "questions": [
          {
            "number": 41,
            "prompt": "Explique como as regras de um firewall funcionam, incluindo ordem de avaliação, sentido do tráfego (entrada/saída) e o princípio de negar tudo por padrão.",
            "type": "disc",
            "id": "si-41",
            "answer": "Uma regra de firewall tem a forma: “se o tráfego vem de [origem], vai para [destino], usa [porta/protocolo], então [permitir/negar/registrar]”. As regras são lidas de cima para baixo e a primeira que combina vale. Também importa o sentido: entrada (de fora para dentro) e saída (de dentro para fora). A boa prática é negar tudo por padrão e liberar apenas o necessário (menor privilégio). O firewall controla por onde o tráfego passa, mas não garante que o conteúdo seja inofensivo."
          },
          {
            "number": 42,
            "prompt": "Compare as arquiteturas Dual Homed Host, Screened Host e Screened Subnet. Explique qual problema cada uma corrige e qual é a mais segura.",
            "type": "disc",
            "id": "si-42",
            "answer": "Dual Homed Host: um servidor com duas placas de rede, uma para a internet e outra para a rede interna, com o encaminhamento de pacotes desligado; a comunicação só atravessa por um serviço/proxy rodando nele. Fraqueza: é uma única máquina protegendo tudo; se cair ou for invadida, a rede interna fica exposta. Screened Host: um roteador de filtragem voltado para a internet e um Bastion Host dentro da rede interna; o roteador só deixa o tráfego externo chegar ao bastion. Vantagem: duas camadas. Fraqueza: o bastion está dentro da rede interna; se for comprometido, o atacante já está lá dentro. Screened Subnet: cria uma DMZ entre dois filtros, um externo e um interno; os servidores públicos ficam na DMZ e a rede interna atrás do segundo filtro. É a mais segura: se um servidor público for invadido, o atacante ainda enfrenta o filtro interno."
          },
          {
            "number": 43,
            "prompt": "Uma loja virtual mantém um servidor web acessível ao público e um banco de dados privado. Qual arquitetura de firewall é adequada? Justifique a distribuição dos serviços.",
            "type": "disc",
            "id": "si-43",
            "answer": "A arquitetura adequada é a Screened Subnet (sub-rede filtrada), com DMZ entre dois filtros. O servidor web fica na DMZ, acessível ao público; o banco de dados fica na rede interna, atrás do filtro interno, sem acesso direto da internet. Se o servidor web for comprometido, o atacante ainda precisa atravessar o filtro interno para alcançar o banco. Isso aplica segmentação e menor privilégio, separando o serviço público dos dados privados."
          },
          {
            "number": 44,
            "prompt": "Uma empresa tem um único provedor de internet, mas precisa separar os setores administrativo, visitantes e servidores públicos. Como isso pode ser feito?",
            "type": "disc",
            "id": "si-44",
            "answer": "Pode-se segmentar internamente com sub-redes diferentes, VLANs e zonas no firewall, mantendo um único link de internet. Exemplo: visitantes acessam só a internet; administrativo acessa recursos internos e internet; servidores públicos ficam na DMZ, acessíveis de fora, mas sem acesso livre à rede interna. Regras entre zonas definem quem fala com quem. O provedor único não impede a separação, porque ela acontece dentro da rede da empresa."
          },
          {
            "number": 45,
            "prompt": "Diferencie detecção por assinaturas, por anomalias e por diretivas. Dê um exemplo de situação em que cada método seria útil.",
            "type": "disc",
            "id": "si-45",
            "answer": "Assinaturas: procuram padrões de ataques já conhecidos; são precisas para ataques conhecidos, mas não pegam zero-day. Exemplo: detectar um malware cujo padrão já está no catálogo. Anomalias: procuram comportamento que foge do normal; podem pegar ataques inéditos, mas geram mais falsos positivos e precisam aprender o “normal”. Exemplo: tráfego de madrugada em volume muito acima do habitual. Diretivas (políticas): verificam se o tráfego viola uma regra definida pela empresa; refletem a política da organização, mas só detectam o que está escrito nas regras. Exemplo: acesso a uma categoria de site proibida pela política interna."
          },
          {
            "number": 46,
            "prompt": "Compare HIDS/HIPS e NIDS/NIPS. Por que uma alteração maliciosa em arquivos de um computador pode não ser percebida por um sistema de detecção de rede?",
            "type": "disc",
            "id": "si-46",
            "answer": "HIDS/HIPS ficam instalados no computador e enxergam arquivos, processos, logs, registro e integridade do sistema. NIDS/NIPS ficam em pontos da rede e enxergam os pacotes que passam. Uma alteração maliciosa em arquivos feita localmente (pendrive, usuário com acesso físico, processo interno) não gera tráfego de rede, então o NIDS não a percebe; além disso, tráfego criptografado esconde o conteúdo. Só o HIDS, que está no host, consegue ver a alteração."
          },
          {
            "number": 47,
            "prompt": "O que é um honeypot e por que uma organização usaria um servidor-isca? Explique também o que uma honeynet mostra a mais e qual é o risco do honeypot.",
            "type": "disc",
            "id": "si-47",
            "answer": "Honeypot é um sistema-isca, sem valor real, isolado e monitorado, que parece interessante para o atacante. Como ninguém legítimo precisa usá-lo, qualquer acesso é suspeito. A organização o usa para observar técnicas, ferramentas e origem dos atacantes, detectar ameaças cedo, distrair atacantes dos sistemas reais e gerar informação para melhorar as defesas. Risco: se mal isolado, o atacante pode usá-lo como trampolim. Honeynet é uma rede inteira de honeypots, simulando um ambiente real; mostra a movimentação lateral, varreduras de rede, a cadeia completa do ataque e a interação entre sistemas diferentes."
          },
          {
            "number": 48,
            "prompt": "Explique como um NGFW difere de um firewall básico quando várias aplicações usam a porta 443. Por que o IPS integrado pode bloquear uma ameaça mesmo com a porta liberada? Qual é a dificuldade de inspecionar HTTPS?",
            "type": "disc",
            "id": "si-48",
            "answer": "O firewall básico decide por IP, porta e protocolo. Hoje quase tudo usa a porta 443: sites, videochamada, redes sociais, nuvem e malware; para o firewall básico, tudo parece igual. O NGFW entende qual aplicação está sendo usada (mesmo na mesma porta), qual usuário, tem IPS integrado e usa DPI. O IPS integrado bloqueia mesmo com a porta liberada porque porta liberada só significa que o caminho está aberto, não que o conteúdo é seguro; o IPS examina o que trafega e bloqueia se reconhecer um ataque. Inspecionar HTTPS é difícil porque o conteúdo está criptografado por TLS; é preciso descriptografar e recriptografar (inspeção TLS), usando um certificado da empresa instalado nas máquinas, o que consome processamento, tem implicações de privacidade e pode falhar com aplicações que fixam o certificado (*certificate pinning*)."
          },
          {
            "number": 49,
            "prompt": "Quais são os papéis do servidor de políticas, do servidor de autenticação e dos switches/pontos de acesso em uma implantação NAC? Como IEEE 802.1X e RADIUS trabalham juntos no Wi-Fi corporativo?",
            "type": "disc",
            "id": "si-49",
            "answer": "O servidor de políticas guarda as regras e decide o que fazer com cada conexão. O servidor de autenticação (por exemplo, RADIUS, ligado ao AD/LDAP) confirma a identidade. Os switches e pontos de acesso aplicam a decisão: liberam, bloqueiam ou isolam. No Wi-Fi corporativo com 802.1X, o dispositivo do usuário é o suplicante, o AP ou switch é o autenticador e o servidor de autenticação é o RADIUS. O funcionário tenta conectar; o AP só aceita tráfego de autenticação; o AP repassa as credenciais ao RADIUS; o RADIUS valida (por exemplo, no Active Directory); a resposta volta ao AP; o AP libera ou mantém bloqueado."
          },
          {
            "number": 50,
            "prompt": "Um notebook corporativo está autenticado, mas desatualizado. Como um NAC poderia lidar com esse caso? Em que o antigo NAP da Microsoft se relacionava com essa ideia?",
            "type": "disc",
            "id": "si-50",
            "answer": "O NAC verifica a conformidade (postura) do dispositivo, não só a identidade. Se o notebook está autenticado, mas desatualizado, o NAC pode colocá-lo em quarentena ou em uma VLAN de remediação, onde ele só alcança o que precisa para se corrigir (como o servidor de atualizações). Depois de corrigido, o dispositivo é reavaliado e liberado. O antigo NAP da Microsoft tinha a mesma ideia: checar a “saúde” do computador (antivírus, firewall, atualizações) e restringir quem não estivesse em conformidade. Foi descontinuado, mas o conceito continua nos NACs atuais.\n\n---\n\n**Fim do questionário.**"
          }
        ]
      }
    ]
  }
};
