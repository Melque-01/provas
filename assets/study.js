const STUDY_DATA = {
  os: {
    intro: "Base: Tanenbaum & Bos, cap. 4, e apresentação Acesso a Arquivos (2026/2). Leia a teoria e use as questões da apresentação para revisar.",
    sections: [
      {
        id: "por-que",
        title: "Por que sistemas de arquivos existem",
        blocks: [
          { p: "Um processo só guarda informação no próprio espaço de endereçamento, o que gera três problemas: capacidade limitada, perda da informação quando o processo termina e acesso por um único processo." },
          { ul: ["Capacidade: armazenar uma quantidade muito grande de informação.", "Persistência: a informação deve sobreviver ao término do processo.", "Compartilhamento: múltiplos processos devem acessá-la ao mesmo tempo."] },
          { p: "O disco é visto como uma sequência linear de blocos de tamanho fixo, com só duas operações: ler o bloco `k` e escrever no bloco `k`. O arquivo é a abstração que esconde isso — assim como o processo abstrai o processador e o espaço de endereçamento abstrai a memória." },
          { ul: ["Processo: programa em execução; cria e usa arquivos.", "Arquivo: unidade lógica de informação, persistente, compartilhável.", "Sistema de arquivos: a parte do SO que estrutura, nomeia, acessa, protege, implementa e gerencia os arquivos."] },
          { p: "Analogia: o espaço de endereçamento é a mesa de trabalho do processo; o sistema de arquivos é o armário. A mesa é rápida, mas pequena e some no fim do expediente; o armário é grande, persiste e vários funcionários podem abrir." }
        ]
      },
      {
        id: "nomeacao",
        title: "Nomeação de arquivos",
        blocks: [
          { p: "Quem cria o arquivo dá o nome; ao terminar o processo, o arquivo continua existindo e é acessado pelo nome. O nome é a abstração que esconde blocos, setores e hardware." },
          { ul: ["UNIX/Linux: distingue maiúsculas — `maria`, `Maria` e `MARIA` são três arquivos.", "MS-DOS: não distingue — os três nomes são o mesmo arquivo.", "Padrão 8.3: 1 a 8 caracteres de nome + extensão de 1 a 3; usado pelo FAT-16 (MS-DOS, Windows 95/98)."] },
          { dl: [["FAT-16", "usado por MS-DOS, Windows 95 e 98; nomes no padrão 8.3."], ["FAT-32", "extensão do FAT-16, no Windows 98."], ["NTFS", "nativo das versões Windows NT/2000/XP/Vista/7/8; nomes em Unicode."], ["ReFS", "Resilient File System, segundo sistema do Windows 8, voltado a servidores."], ["exFAT", "otimizado para flash drives; único moderno da Microsoft que o OS X lê e escreve."]] },
          { p: "Extensões: no UNIX são só convenção — o SO não impõe e pode haver várias (`homepage.html.zip`). No Windows, cada extensão é registrada com um programa proprietário: clicar duas vezes em `file.docx` abre o Word." }
        ]
      },
      {
        id: "estruturas",
        title: "Estruturas de arquivo",
        blocks: [
          { ul: ["Sequência de bytes: máxima flexibilidade; o SO só vê bytes e o significado é imposto pelos programas. Usada por UNIX/Linux, OS X e Windows.", "Sequência de registros de tamanho fixo: veio dos cartões perfurados de 80 colunas e impressoras de 132 colunas; nenhum sistema de propósito geral atual usa como primária.", "Árvore de registros: registros com campo-chave em posição fixa, ordenados pela chave; busca rápida sem ler o arquivo todo; usada em alguns mainframes para dados comerciais."] },
          { p: "Estrutura de arquivo não é estrutura de diretórios: a primeira trata do conteúdo interno do arquivo; a segunda, de como os arquivos são organizados e listados no sistema." }
        ]
      },
      {
        id: "tipos",
        title: "Tipos de arquivos",
        blocks: [
          { ul: ["Regulares: informação do usuário, ASCII ou binário.", "Diretórios: arquivos do sistema que mantêm a estrutura do sistema de arquivos.", "Especiais de caracteres (UNIX): dispositivos de E/S seriais — terminais, impressoras, redes.", "Especiais de blocos (UNIX): discos."] },
          { p: "ASCII: linhas de texto, exibíveis e editáveis em qualquer editor, fáceis de encadear em pipelines; problema: fim de linha (carriage return, line feed ou os dois). Binário: estrutura interna conhecida pelos programas; imprimir gera \"lixo\" incompreensível." },
          { p: "Executável UNIX tem 5 seções:" },
          { ul: ["Cabeçalho: número mágico, tamanhos das partes, ponto de entrada e flags.", "Texto (o código).", "Dados.", "Bits de realocação: usados ao carregar o programa na memória.", "Tabela de símbolos: para correção de erros (depuração)."] },
          { p: "O número mágico identifica o arquivo como executável e evita executar por acidente algo fora do formato. Todo SO deve reconhecer ao menos o próprio executável." },
          { p: "Arquivos fortemente tipificados (TOPS-20): extensões obrigatórias e recompilação automática se o fonte fosse mais novo. Ajudam novatos, mas atrapalham usuários experientes quando o fluxo não foi previsto pelos projetistas." },
          { p: "Analogia: a extensão é o rótulo do pote, não o conteúdo — um pote escrito açúcar pode guardar sal. Por isso o número mágico confere o executável antes de rodá-lo." }
        ]
      },
      {
        id: "acesso",
        title: "Acesso aos arquivos",
        blocks: [
          { ul: ["Sequencial: lê todos os bytes/registros em ordem, do começo; não pula; pode rebobinar. Conveniente para fita magnética.", "Aleatório: lê em qualquer ordem ou acessa registros pela chave; surgiu com os discos; usa `seek`."] },
          { p: "Exemplo: banco de dados de reserva de voo acessa o registro desejado sem ler os registros de milhares de outros voos." },
          { p: "Analogia: acesso sequencial é ler um livro página por página; aleatório é abrir direto na página desejada. A fita é o livro; o disco permite o salto." }
        ]
      },
      {
        id: "acesso-indices",
        title: "Índices, seek e read",
        blocks: [
          { p: "Acesso aleatório não é o mesmo que busca por chave. Se o programa já sabe a posição (byte 500), pode ir direto; se quer a matrícula 1004, precisa descobrir onde o registro está. O índice resolve a segunda pergunta." },
          { dl: [["Acesso sequencial", "percorre os registros em ordem; para chegar ao quarto, passa pelos anteriores. Ex.: logs, fitas."], ["Acesso aleatório", "começa em uma posição escolhida; não lê os anteriores. Ex.: trecho de um vídeo, `seek`."], ["Índice", "estrutura auxiliar que associa chaves (matrícula, CPF) a referências de registros."]] },
          { p: "O índice ocupa espaço e precisa ser atualizado em INSERT/UPDATE/DELETE. Ele ajuda a localizar; o acesso aleatório lê a partir da posição encontrada. Um acesso aleatório com posição conhecida funciona mesmo sem índice." },
          { code: ["CREATE TABLE alunos (", "  id INTEGER PRIMARY KEY,", "  matricula TEXT NOT NULL,", "  nome TEXT NOT NULL", ");", "", "CREATE INDEX idx_matricula ON alunos(matricula);", "", "EXPLAIN QUERY PLAN", "SELECT * FROM alunos WHERE matricula = '1004';"] },
          { p: "Índices podem usar árvores B: as chaves orientam o caminho até a referência. No SQLite, o índice fica gravado no arquivo `.db`. No plano de consulta, `SCAN` indica varredura e `SEARCH ... USING INDEX` indica uso do índice." },
          { p: "`seek(600)` define a posição; `read(20)` lê 20 bytes a partir dela. `seek` não pesquisa matrícula nem CPF: recebe uma posição. Interfaces modernas podem oferecer `read_at(posição, quantidade)`." },
          { code: ["with open('dados.txt', 'rb') as arquivo:", "    arquivo.seek(100)", "    dados = arquivo.read(20)", "    print(dados)"] },
          { note: "Acesso aleatório não é sempre mais rápido para ler o arquivo inteiro; para varrer tudo, o sequencial costuma ser melhor." },
          { p: "Analogia: o índice é o índice remissivo do livro: você acha a chave e vai direto à página. Sem ele, é folhear até encontrar." }
        ]
      },
      {
        id: "atributos",
        title: "Atributos (metadados)",
        blocks: [
          { p: "Atributos são metadados: informações extras associadas ao arquivo, além do nome e dos dados. Eles identificam, protegem e administram o arquivo; não fazem parte do conteúdo." },
          { dl: [["Nome", "identifica o arquivo."], ["Proprietário", "indica quem é responsável."], ["Permissões", "controlam leitura, escrita e execução."], ["Oculto", "controla a exibição em listagens comuns; não é proteção nem criptografia."], ["Archive", "sinaliza alterações para rotinas de backup."], ["Temporário", "identifica arquivos de uso temporário."], ["Tamanho do registro", "informa o tamanho de registros estruturados."], ["Posição da chave", "indica onde a chave começa dentro do registro."], ["Tamanho da chave", "informa quantos bytes a chave ocupa."], ["Datas", "criação, último acesso e última modificação."], ["Tamanho atual / máximo", "tamanho lógico e limite, quando o sistema usa."]] },
          { ul: ["Flag de arquivamento: o programa de backup zera o bit; o SO o recoloca sempre que o arquivo é modificado — assim o backup sabe o que salvar.", "Flag temporário: apaga o arquivo automaticamente quando o processo criador termina.", "Datas de criação, último acesso e última alteração: o `make` usa para decidir o que recompilar.", "Tamanho máximo: mainframes antigos exigiam informá-lo na criação, para reservar espaço."] },
          { note: "Oculto não é sinônimo de protegido. A flag só influencia a exibição; permissões continuam controlando o acesso." },
          { p: "Analogia: atributos são a etiqueta da bagagem (dono, destino, peso, data); não são a roupa dentro da mala. Oculto esconde a etiqueta, não tranca a mala." }
        ]
      },
      {
        id: "operacoes",
        title: "Operações com arquivos",
        blocks: [
          { code: ["Create · Delete · Open · Close · Read · Write", "Append · Seek · Get attributes · Set attributes · Rename"] },
          { p: "Cada operação tem um contrato próprio. Create cria a entrada; Delete remove a referência e libera espaço, mas não sobrescreve os bytes; Open verifica permissões e prepara o acesso (não lê tudo); Close libera recursos e esvazia buffers da aplicação, mas não garante persistência física." },
          { ul: ["`Read` copia bytes para um buffer e pode devolver menos que o pedido no fim do arquivo.", "`Write` grava na posição atual e sobrescreve; no meio do arquivo não insere espaço para novos bytes.", "`Append` só acrescenta no fim; é uma escrita orientada ao final, muitas vezes implementada por modo de abertura.", "`Seek` altera o indicador de posição; não pesquisa chaves nem lê sozinho.", "`Get Attributes` consulta metadados; `Set Attributes` altera os permitidos (flags, permissões).", "`Rename` altera nome/caminho e, no mesmo sistema de arquivos, normalmente não copia o conteúdo."] },
          { code: ["open('alunos.txt', 'x').close()       # create", "os.remove('relatorio.pdf')             # delete", "arquivo = open('alunos.txt', 'r')      # open", "dados = arquivo.read(10)                # read", "arquivo.seek(1); arquivo.write(b'X')   # write", "with open('eventos.log', 'a') as f:     # append", "    f.write('Novo evento')", "info = os.stat('codigo.c')             # get attributes", "os.rename('a.txt', 'b.txt')            # rename"] },
          { note: "Excluir não é o mesmo que sobrescrever os dados. Depois do Close, alterações ainda podem estar no cache do SO; para durabilidade, use sincronizações como fsync." },
          { p: "Analogia: open é pegar a chave do armário; read e write são usar o conteúdo; close é devolver a chave. O cache é o rascunho na mesa: só chega ao armário de verdade com fsync." }
        ]
      },
      {
        id: "questoes-os",
        title: "Questões da apresentação (gabarito)",
        blocks: [
          { p: "As 17 questões objetivas da apresentação, com resposta comentada. Use para revisar acesso, índices, atributos e operações." },
          { dl: [["1. No acesso sequencial, para encontrar o quarto registro, o programa normalmente...", "Alternativa B — percorre os registros anteriores na ordem de leitura."], ["2. Qual situação representa melhor o acesso sequencial?", "Alternativa D — processar um arquivo de logs do início ao fim."], ["3. A principal característica do acesso aleatório é...", "Alternativa A — permitir começar a leitura em uma posição específica."], ["4. Na prática, um índice de banco de dados é...", "Alternativa C — uma estrutura organizada que associa chaves a referências de registros."], ["5. O programa sabe que o dado começa no byte 500. Pode acessar sem índice?", "Alternativa B — sim; o índice não é necessário quando a posição já é conhecida."], ["6. Qual alternativa descreve seek e read?", "Alternativa A — seek define a posição atual; read lê os dados."], ["7. Ao consultar uma matrícula com índice adequado, o banco pode...", "Alternativa D — usar o índice para localizar uma referência e carregar o registro."], ["8. Qual informação é atributo, e não conteúdo?", "Alternativa B — a data da última modificação."], ["9. Marcar um arquivo como oculto significa que...", "Alternativa C — ele pode não aparecer nas listagens comuns."], ["10. Para que serve a sinalização Archive?", "Alternativa A — indicar alterações para rotinas de backup."], ["11. Em registros estruturados, a posição da chave informa...", "Alternativa D — onde a chave começa dentro de cada registro."], ["12. Por que o make consulta datas de modificação?", "Alternativa B — para identificar fontes que precisam de recompilação."], ["13. Qual é uma finalidade comum da operação Open?", "Alternativa C — preparar o acesso e verificar permissões."], ["14. Qual operação acrescenta uma nova linha a um log?", "Alternativa D — Append."], ["15. Arquivo ABCDE, seek(1) e write('X'). O resultado é...", "Alternativa A — AXCDE; Write sobrescreve o byte, não insere."], ["16. Qual alternativa diferencia Get e Set Attributes?", "Alternativa B — um consulta metadados; o outro altera os permitidos."], ["17. Por que Close não garante persistência física?", "Alternativa C — alterações podem permanecer no cache do sistema operacional; use fsync para sincronizar."]] }
        ]
      },
      {
        id: "copyfile",
        title: "Programa copyfile",
        blocks: [
          { code: ["in_fd = open(argv[1], O_RDONLY);      // origem", "out_fd = creat(argv[2], OUTPUT_MODE); // destino", "while (TRUE) {", "  rd_count = read(in_fd, buffer, BUF_SIZE);", "  if (rd_count <= 0) break;           // fim de arquivo ou erro", "  wt_count = write(out_fd, buffer, rd_count);", "}", "close(in_fd); close(out_fd);"] },
          { ul: ["`argc` = quantidade de argumentos na linha de comando, incluindo o nome do programa (deve ser 3).", "Descritores de arquivo (`in_fd`, `out_fd`): pequenos inteiros devolvidos por `open`/`creat`; `-1` indica falha.", "`write` usa `rd_count`, não `BUF_SIZE`: o último `read` só retorna 4096 se o arquivo for múltiplo de 4 KB.", "`read` retorna 0 no fim do arquivo e o laço termina.", "Códigos de saída: 0 = sucesso; diferente de 0 = erro (é o único meio de reportar erros neste programa)."] }
        ]
      },
      {
        id: "diretorios",
        title: "Diretórios de nível único",
        blocks: [
          { p: "Diretórios (pastas) controlam os arquivos e são, eles mesmos, arquivos. No diretório de nível único, um único diretório (às vezes chamado de raiz) contém todos os arquivos." },
          { p: "Vantagens: simplicidade e localizar rápido (só há um lugar para procurar). Era comum nos primeiros PCs de um usuário; o CDC 6600, primeiro supercomputador do mundo, também tinha um único diretório, mesmo com muitos usuários, para manter o software simples." },
          { p: "Analogia: diretório único é uma pasta com todos os documentos soltos; a árvore de diretórios é um arquivo de aço com pastas e subpastas." }
        ]
      },
      {
        id: "cola",
        title: "Cola rápida",
        blocks: [
          { ul: ["Arquivo = abstração do disco; unidade lógica, persistente, compartilhável.", "3 requisitos: capacidade, persistência, compartilhamento.", "UNIX diferencia maiúsculas; MS-DOS não. 8.3 = 8 caracteres + 3 de extensão.", "Estruturas: bytes (UNIX/Windows) · registros fixos (mainframes) · árvore por chave.", "Tipos: regular · diretório · especial de caracteres · especial de blocos.", "Executável: cabeçalho (número mágico) · texto · dados · realocação · símbolos.", "Acesso: sequencial (fita) · aleatório (disco, usa `seek`).", "`open` carrega atributos na memória; `close` força gravar o último bloco.", "Descritor de arquivo = inteiro pequeno que identifica o arquivo aberto; `-1` = falha."] }
        ]
      }
    ]
  },
  si: {
    intro: "Base: apresentações de Arquiteturas de Firewall, IDS/IPS, NGFW e NAC/NAP (2026/2), além do guia de estudo. Ordem: firewall → arquiteturas → detecção → iscas → NGFW → NAC → caso.",
    sections: [
      {
        id: "defesa",
        title: "Defesa em profundidade",
        blocks: [
          { p: "Nenhuma proteção sozinha é suficiente. A ideia é colocar várias camadas: se uma falhar, a próxima ainda segura o ataque. Quase tudo deste conteúdo é uma camada: firewall, IDS/IPS, honeypot, NGFW/UTM e NAC." },
          { p: "Analogia: um prédio com portão, portaria, câmeras, catraca e cofre. Ninguém confia só no portão." }
        ]
      },
      {
        id: "firewall",
        title: "Firewall",
        blocks: [
          { p: "Um filtro colocado entre duas redes (normalmente a internet e a rede interna) que decide, por regras, o que passa e o que é barrado. Regra típica: se o tráfego vem de [origem], vai para [destino], usa [porta/protocolo], então [permitir/negar/registrar]." },
          { ul: ["As regras são lidas de cima para baixo; a primeira que combina vale.", "Boa prática: negar tudo por padrão e liberar só o necessário (menor privilégio).", "Também importa o sentido: entrada (de fora para dentro) e saída (de dentro para fora)."] },
          { dl: [["Stateless", "decide pelo cabeçalho de cada pacote (IP, porta, protocolo), sem memória; rápido, mas esquece o contexto."], ["Stateful", "analisa cabeçalho e estado da conexão; só deixa entrar resposta de algo que alguém de dentro pediu."], ["Proxy/aplicação", "olha o conteúdo no nível da aplicação; mais profundo, porém mais lento."]] },
          { p: "Erro comum: achar que o firewall protege de tudo. Ele controla por onde o tráfego passa; não garante que o conteúdo é inofensivo." },
          { p: "Analogia: o firewall é o porteiro com uma lista: confere origem, destino e porta antes de deixar passar. Stateful é o porteiro que anota quem entrou para só liberar a volta de quem foi anunciado." }
        ]
      },
      {
        id: "proxy",
        title: "Servidor proxy",
        blocks: [
          { p: "Um intermediário: em vez de o computador falar direto com o site, ele pede ao proxy, e o proxy faz o pedido em nome dele." },
          { ul: ["Esconde os endereços internos (o site vê só o proxy).", "Filtra sites e conteúdos (bloquear categorias, verificar vírus).", "Registra quem acessou o quê (auditoria).", "Cache: guarda páginas já baixadas para acelerar."] },
          { ul: ["HTTPS é criptografado: sem interceptação de TLS, o proxy não vê o conteúdo.", "Pode virar gargalo ou ponto único de falha.", "Quem não usa o proxy (aplicação fora da configuração) pode escapar do controle."] },
          { p: "Analogia: o proxy é o concierge: você não fala direto com o entregador; ele recebe, confere e entrega em seu nome. Só que, se o pacote vier lacrado (HTTPS), ele não vê o conteúdo." }
        ]
      },
      {
        id: "arquiteturas",
        title: "Arquiteturas de firewall",
        blocks: [
          { p: "Arquitetura não é o mesmo que tipo de firewall: ela descreve onde os componentes ficam e como se relacionam. Exemplos: Dual Homed Host, Screened Host e Screened Subnet (DMZ). Uma boa arquitetura depende de regras bem configuradas." },
          { dl: [["Dual Homed Host", "um servidor com duas placas de rede, encaminhamento desligado; a comunicação só atravessa por um serviço/proxy no host. Fraqueza: é uma única máquina protegendo tudo."], ["Screened Host", "roteador de filtragem voltado para a internet + Bastion Host (máquina fortificada) dentro da rede interna. Duas camadas, mas se o bastion for comprometido, o atacante já está lá dentro."], ["Screened Subnet / DMZ", "sub-rede intermediária entre dois filtros (externo e interno); os servidores públicos (site, e-mail, DNS) ficam na DMZ. Se um servidor público for invadido, o atacante ainda enfrenta o filtro interno."]] },
          { p: "Regra mental para a prova: pergunta com servidor público + dados privados → Screened Subnet; o público vai na DMZ, o privado fica dentro." },
          { p: "Regras típicas de uma DMZ: internet → web na DMZ (HTTPS) permitir; internet → banco interno bloquear; web na DMZ → API interna autorizada permitir; web na DMZ → outros PCs da secretaria bloquear. Portas, origens, destinos e identidades precisam ser especificados." },
          { p: "Se um servidor da DMZ for comprometido, o atacante ainda encontra o firewall interno e as regras restritivas até o banco de dados privado. DMZ reduz a exposição, mas não elimina ataques nem substitui políticas, atualizações e monitoramento." },
          { p: "Acesso remoto de funcionários em home office: a VPN cria um túnel criptografado até a rede; o serviço pode ser publicado na DMZ ou no firewall. Ela não substitui a DMZ nem as regras internas. O cenário clássico de prova combina dois firewalls delimitando a DMZ, servidor web nela e VPN para os remotos." },
          { p: "Analogia: Dual Homed Host é uma portaria única; Screened Host é porteiro na rua mais recepção fortificada; Screened Subnet/DMZ é a sala de espera entre dois portões — o visitante circula ali, mas não entra na área restrita." }
        ]
      },
      {
        id: "segmentacao",
        title: "Segmentação de redes",
        blocks: [
          { p: "Segmentar é dividir a rede em partes que não se enxergam livremente, para limitar o estrago de um incidente e aplicar regras diferentes a cada grupo." },
          { ul: ["Sub-redes diferentes (faixas de IP separadas).", "VLANs: redes lógicas dentro dos mesmos switches.", "Firewall com várias interfaces (zonas) e regras entre zonas."] },
          { p: "Ter um só provedor de internet não impede separar setores: a separação acontece dentro da rede da empresa; todos podem compartilhar o mesmo link. Exemplo: visitantes → só internet; administrativo → recursos internos e internet; servidores públicos → DMZ." },
          { p: "Analogia: segmentar é dividir o prédio em andares com cartões diferentes: um crachá perdido abre um andar, não o prédio inteiro." }
        ]
      },
      {
        id: "ids-ips",
        title: "IDS e IPS",
        blocks: [
          { ul: ["IDS (Detecção): vê e avisa. Costuma ser passivo: recebe uma cópia do tráfego.", "IPS (Prevenção): vê e age; fica em linha (inline) e consegue descartar pacotes, encerrar conexões e bloquear origens. Contrapartida: falso positivo bloqueia tráfego legítimo e pode atrasar."] },
          { ul: ["Falso positivo: alarme para algo que não era ataque.", "Falso negativo: ataque real que passou sem ser detectado (o mais perigoso)."] },
          { dl: [["Assinaturas", "\"isto se parece com um ataque que já conheço?\" — preciso para ataques conhecidos, mas não pega zero-day."], ["Anomalias", "\"isto foge do comportamento normal?\" — pode pegar ataques inéditos, mas gera mais falsos positivos."], ["Diretivas", "\"isto viola uma regra da empresa?\" — reflete a política; só detecta o que está escrito."]] },
          { ul: ["HIDS/HIPS (host): enxergam arquivos, processos, logs e integridade do sistema.", "NIDS/NIPS (rede): enxergam os pacotes que passam. Ação local (pendrive, acesso físico, processo interno) não gera tráfego, então só o HIDS percebe; tráfego criptografado esconde o conteúdo da rede."] },
          { p: "Analogia: IDS é o alarme de incêndio, que só apita; IPS é o extintor automático, que apaga sozinho. O alarme não estraga nada, mas só avisa; o extintor age, porém pode disparar onde não havia fogo (falso positivo)." }
        ]
      },
      {
        id: "honeypot",
        title: "Honeypot e Honeynet",
        blocks: [
          { p: "Honeypot é um sistema-isca, sem valor real, isolado e monitorado. Como ninguém legítimo precisa usá-lo, qualquer acesso é suspeito." },
          { ul: ["Para quê: observar técnicas, ferramentas e origem dos atacantes; detectar cedo; distrair dos sistemas reais; gerar informação para melhorar defesas.", "Risco: mal isolado, vira trampolim para o atacante.", "Baixa interatividade: simula alguns serviços; mais seguro, mostra menos. Alta interatividade: sistema real completo; mostra mais, é mais arriscado.", "Honeynet: rede inteira de honeypots; mostra movimentação lateral, varreduras e a cadeia completa do ataque."] },
          { p: "Analogia: honeypot é um cofre falso num corredor isolado: quem se interessa por ele não tinha motivo legítimo, então tudo o que fizer ali é observado." }
        ]
      },
      {
        id: "ngfw",
        title: "NGFW, DPI e UTM",
        blocks: [
          { p: "Problema do firewall básico: hoje quase tudo usa a porta 443 (HTTPS) — sites, videochamada, nuvem e malware. Para ele, tudo parece igual." },
          { ul: ["NGFW: entende qual aplicação e qual usuário estão por trás do tráfego (mesmo na mesma porta), tem IPS integrado e usa DPI.", "DPI (Deep Packet Inspection): analisa o conteúdo (payload) do pacote, além do cabeçalho; permite reconhecer aplicações, malware e vazamento de dados.", "HTTPS: conteúdo criptografado por TLS; para inspecionar, é preciso descriptografar (inspeção TLS com certificado da empresa). Custa processamento, tem implicações de privacidade e falha com certificate pinning.", "IPS integrado bloqueia mesmo com a porta liberada: porta aberta não significa conteúdo seguro.", "UTM: equipamento que junta várias funções (firewall, antivírus, antispam, filtro web, VPN, IPS) para simplificar a gestão; comum em empresas menores."] },
          { p: "NGFW e UTM não são opostos: UTM é a ideia de consolidar funções; NGFW, de firewall mais inteligente. São eixos diferentes; a diferença é, em boa parte, comercial." },
          { ul: ["Cinco pilares do NGFW: inspeção avançada, prevenção de intrusões, controle de aplicações, visibilidade e escalabilidade.", "Visibilidade: registra uso, eventos e conexões. DPI, IPS e inspeção TLS reduzem o throughput efetivo em relação ao firewall puro.", "Instalação típica: internet → ONT/modem → NGFW → switch com VLANs → LAN + DMZ. Um único provedor pode atender várias redes internas.", "Controle de aplicações por zona/usuário: bloquear jogos no laboratório e manter o portal acadêmico, com políticas por rede, setor ou usuário identificado.", "Equipamentos reais: FortiGate, Palo Alto, Sophos, Cisco e Check Point; comparar portas, sessões, throughput e licenças dos serviços de segurança."] },
          { p: "Analogia: o firewall básico é o porteiro que só olha o crachá (porta 443); o NGFW reconhece a pessoa, a aplicação e o que ela carrega; o DPI é abrir a mala para ver o conteúdo." }
        ]
      },
      {
        id: "nac",
        title: "NAC, 802.1X, RADIUS e NAP",
        blocks: [
          { p: "NAC (Network Access Control) controla quem e o que pode se conectar à rede e com qual nível de acesso, seguindo políticas. NAC é uma abordagem ampla — identidade, postura, autorização e monitoramento —, não um único equipamento." },
          { dl: [["Autenticar", "provar quem você é (usuário e senha, certificado, MFA)."], ["Conformidade (postura)", "verificar como está o dispositivo: antivírus ativo? sistema atualizado? firewall local ligado? Um usuário legítimo pode estar com um notebook infectado."]] },
          { dl: [["Servidor de políticas", "guarda as regras e decide o que fazer com cada conexão."], ["Servidor de autenticação", "RADIUS ligado ao AD/LDAP; confirma a identidade."], ["Switches / pontos de acesso", "aplicam a decisão: liberam, bloqueiam ou isolam."]] },
          { p: "802.1X define três papéis: suplicante (dispositivo do usuário), autenticador (AP ou switch) e servidor de autenticação (RADIUS). No Wi-Fi corporativo: o AP só aceita tráfego de autenticação, repassa as credenciais ao RADIUS, que valida (por exemplo, no Active Directory) e responde; o AP libera ou mantém bloqueado." },
          { p: "Dispositivo não conforme vai para quarentena ou VLAN de remediação, onde só alcança o que precisa para se corrigir; depois de corrigido, é reavaliado e liberado. O NAP (Network Access Protection), tecnologia da Microsoft com a mesma ideia, foi marcado como obsoleto no Server 2012 R2 e removido no Server 2016; o conceito de postura continua nos NACs atuais." },
          { p: "Autenticado não significa automaticamente autorizado: o NAC pode liberar, restringir ou negar conforme a política, e deve reavaliar o dispositivo durante o acesso." },
          { p: "Analogia: NAC é o porteiro da balada: confere a identidade (autenticação) e também o traje (postura do dispositivo). Identidade válida com tênis sujo não entra na área VIP: vai para a quarentena trocar de sapato." }
        ]
      },
      {
        id: "caso",
        title: "Situação-problema: 300 computadores",
        blocks: [
          { p: "Instituição de ensino com laboratórios, secretaria, financeiro e administrativo; um provedor de internet; portal web público e banco interno com dados acadêmicos e financeiros. Três situações: (1) tentativas de acesso ao servidor web com padrões conhecidos; (2) aumento anormal de tráfego à madrugada; (3) alterações inesperadas em arquivos do financeiro sem tráfego suspeito no firewall de borda." },
          { p: "Requisitos: portal externo sem expor a rede administrativa; proteger o banco; monitorar invasões e anomalias; bloquear ameaças automaticamente; monitorar alterações locais; usar a infraestrutura existente." },
          { dl: [["1. Arquitetura", "Screened Subnet (DMZ) com firewall externo e interno. Portal web na DMZ; banco na LAN interna; o firewall interno restringe DMZ → banco."], ["2. Segmentação", "VLANs/sub-redes para laboratórios, administrativo, financeiro e visitantes; um único provedor atende todas; a DMZ isola os serviços públicos."], ["3. IDS/IPS", "NIDS/NIPS para o tráfego; HIDS/HIPS para arquivos e processos locais; IPS integrado ao NGFW ou appliance; IDS passivo para monitorar cópias."], ["4. Métodos", "Situação 1: assinaturas (ataques conhecidos). Situação 2: anomalias (aumento fora do padrão), combinadas com assinaturas para o ataque em si."], ["5. Host vs rede", "A situação 3 não gera tráfego de rede; firewall e NIDS não veem alterações locais. Use HIDS/HIPS com integridade de arquivos, logs e processos."], ["6. Proposta final", "Defesa em profundidade: firewall + DMZ + segmentação + IDS/IPS + HIDS/HIPS + monitoramento e backup; cada camada cobre a falha da anterior."]] },
          { note: "A resposta deve justificar a escolha da arquitetura e relacionar os mecanismos, não apenas listar produtos." }
        ]
      },
      {
        id: "questoes-si",
        title: "Questões das apresentações (gabarito)",
        blocks: [
          { p: "Questões comentadas das apresentações de arquiteturas, IDS/IPS, NAC/NAP e NGFW. Use para revisar antes da prova." },
          { dl: [["Arquiteturas 006 — Qual característica define o Dual Homed Host?", "Alternativa E — um computador com duas interfaces entre as redes interna e externa."], ["Arquiteturas 007 — Qual arquitetura é mais adequada para criar uma DMZ?", "Alternativa D — Screened Subnet."], ["Arquiteturas 008 — Na DMZ, os dispositivos geralmente são acessíveis...", "Alternativa A — pela rede externa, mas precisam de proteções."], ["Arquiteturas 009 — DMZ é uma sub-rede entre rede confiável e não confiável, provendo isolamento físico.", "Certo — o material considera a separação entre área externa e rede interna; hoje também pode ser lógica (VLANs, interfaces, políticas)."], ["Arquiteturas 010 — Empresa precisa de ponto único de entrada/saída, portal web sem expor dados internos e acesso remoto. Qual solução?", "Alternativa E — dois firewalls delimitando uma DMZ com servidor web e VPN para os funcionários remotos."], ["IDS/IPS 011 — IDS baseado em regras predefinidas e correspondência de tráfego é o IDS baseado em...", "Alternativa B — assinaturas."], ["IDS/IPS 012 — IDS cria perfil de tráfego normal e detecta pacotes estatisticamente incomuns. Em que se baseia?", "Alternativa E — anomalias."], ["IDS/IPS 013 — Qual tipo de IDS utiliza banco de dados de ataques conhecidos?", "Alternativa B — assinatura. 'De rede' e 'de host' são localizações, não métodos."], ["IDS/IPS 014 — IPS bloqueia aumento intenso fora do padrão e acesso fora do horário permitido. Técnicas, respectivamente?", "Alternativa B — anomalias e diretivas."], ["IDS/IPS 015 — NIDS monitora pacotes, mas não impede apagar arquivos locais.", "Certo — NIDS vê o tráfego; operações locais dependem de permissões, backup e controles do host."], ["IDS/IPS 016 — IDS que detecta ameaças somente no servidor em que executa é NIDS.", "Errado — é HIDS; NIDS monitora tráfego de um segmento ou ponto da rede."], ["NAC 01 — Faculdade quer decidir quais notebooks e usuários entram na rede, considerando identidade e conformidade. Qual solução?", "Alternativa B — NAC (controle de acesso à rede)."], ["NAC 02 — Quem aplica a decisão do NAC diretamente na conexão?", "Alternativa A — switch gerenciável ou ponto de acesso."], ["NAC 03 — Credenciais válidas, mas notebook sem atualizações. Qual decisão?", "Alternativa C — acesso restrito até a regularização."], ["NAC 04 — Como separar funcionários, visitantes e quarentena com um único link?", "Alternativa D — VLANs separam segmentos; o NAC pode atribuir o acesso."], ["NAC 05 — Como autenticar usuários individualmente no NAC?", "Alternativa A — IEEE 802.1X e servidor RADIUS."], ["NGFW 01 — Por que permitir TCP 443 não diferencia portal de streaming?", "Alternativa B — aplicações diferentes podem usar a mesma porta."], ["NGFW 02 — NGFW identifica exploração e bloqueia o fluxo. Qual componente previne?", "Alternativa C — IPS integrado."], ["NGFW 03 — Qual afirmação descreve o DPI?", "Alternativa A — examina características adicionais do tráfego e o conteúdo disponível; HTTPS pode exigir inspeção TLS."], ["NGFW 04 — Bloquear jogos só nos laboratórios e manter o portal acadêmico. Qual recurso?", "Alternativa B — controle de aplicações e políticas por zona/usuário."]] }
        ]
      },
      {
        id: "mapa",
        title: "Mapa para fixar",
        blocks: [
          { ul: ["Controle entre redes por regras → firewall.", "Intermediário que acessa pelo usuário → proxy.", "Servidor com duas placas → Dual Homed Host.", "Roteador + máquina fortificada → Screened Host / Bastion.", "Zona entre dois filtros → Screened Subnet / DMZ.", "Separar setores com um só link → VLANs, sub-redes, zonas no firewall.", "Só alerta → IDS. Alerta e bloqueia → IPS.", "Catálogo de ataques / desvio do normal / regras da empresa → assinatura / anomalia / diretiva.", "Vê arquivos e processos → HIDS. Vê pacotes → NIDS.", "Servidor-isca → honeypot. Rede de iscas → honeynet.", "Mesma porta 443, aplicações diferentes → NGFW. Ler o conteúdo → DPI.", "Várias funções em um aparelho → UTM.", "Autenticado, mas dispositivo desatualizado → NAC + quarentena (NAP).", "Wi-Fi corporativo com login → 802.1X + RADIUS."] }
        ]
      }
    ]
  },
  bd: {
    "intro": "Base: Apostila de Geoprocessamento com PostgreSQL e PostGIS (Prof. Glorisnaldo Rosa dos Santos, 2026/2). Estude os capítulos 1 a 14, rode os exemplos no psql e faça os exercícios.",
    "sections": [
      {
        "id": "geoprocessamento",
        "title": "Geoprocessamento e SIG",
        "blocks": [
          {
            "p": "Geoprocessamento é o conjunto de conceitos, técnicas e ferramentas para coletar, armazenar, processar, analisar e representar dados associados a uma posição na Terra. O dado geográfico tem duas componentes: espacial (onde está — coordenadas e geometria) e descritiva (o que é — nome, data, vazão)."
          },
          {
            "dl": [
              [
                "Geoprocessamento",
                "área do conhecimento que reúne as técnicas."
              ],
              [
                "SIG (GIS)",
                "sistema computacional que põe as técnicas em prática: QGIS, ArcGIS, PostGIS."
              ],
              [
                "Cartografia",
                "ciência e arte de representar a Terra em mapas; o SIG vai além e analisa os dados."
              ]
            ]
          },
          {
            "p": "Perguntas que um SIG responde: localização (o que existe aqui?), condição (onde isto ocorre?), tendência (o que mudou?), padrão (como se distribui?) e modelagem (e se...?)."
          },
          {
            "p": "Um SIG reúne dados, software, hardware, métodos e pessoas. As pessoas são o componente mais importante, porque formulam a pergunta e julgam a resposta."
          },
          {
            "p": "Histórico: em 1854 John Snow mapeou mortes por cólera em Londres; nos anos 1960 Roger Tomlinson liderou o CGIS, primeiro SIG; em 1969 surgiu a Esri; a partir dos anos 2000 o software livre (QGIS, PostGIS) e a web popularizaram a área."
          },
          {
            "p": "Arquitetura de referência: aquisição (GNSS, drones, satélites, bases oficiais) → armazenamento e análise (PostgreSQL + PostGIS) → publicação (GeoServer, MapServer, WMS/WFS) → consumo (QGIS, Leaflet, painéis)."
          },
          {
            "note": "O PostGIS permite fazer análise espacial com a linguagem que o desenvolvedor já conhece: SQL."
          }
        ]
      },
      {
        "id": "modelos",
        "title": "Modelos de dados: vetorial e raster",
        "blocks": [
          {
            "p": "A primeira decisão de um projeto espacial é como representar o mundo. Os dois modelos costumam conviver no mesmo projeto."
          },
          {
            "ul": [
              "Vetorial: ponto (um par de coordenadas — poço, poste, sensor), linha (sequência de pontos — estrada, rio, rede) e polígono (área fechada — lote, município, lagoa; pode ter buracos).",
              "Raster: grade de células (pixels), cada uma com um valor; é o modelo das imagens de satélite e de fenômenos contínuos (altitude, temperatura, chuva). Raster de altitude é um MDE."
            ]
          },
          {
            "dl": [
              [
                "Unidade básica",
                "vetorial: ponto, linha, polígono; raster: célula (pixel)."
              ],
              [
                "Melhor para",
                "vetorial: feições discretas e limites precisos; raster: fenômenos contínuos e superfícies."
              ],
              [
                "Atributos",
                "vetorial: vários, em tabela vinculada; raster: um valor por célula em cada banda."
              ],
              [
                "Precisão",
                "vetorial: escala de captura; raster: tamanho da célula."
              ],
              [
                "Operações",
                "vetorial: consultas, topologia, medições; raster: álgebra de mapas, superfícies."
              ]
            ]
          },
          {
            "note": "No raster, quanto menor a célula, maior o detalhe. Pixel de 10 m mostra mais detalhe que 30 m, mas ocupa cerca de nove vezes mais células para cobrir a mesma área."
          },
          {
            "p": "Topologia trata de relações que não mudam com esticamento ou rotação: conectividade, adjacência e continência. Uma base correta não tem sobreposições nem vazios entre vizinhos; os vazios indevidos são chamados slivers e distorcem somas de área."
          },
          {
            "dl": [
              [
                "Shapefile",
                "vetorial antigo, formado por vários arquivos."
              ],
              [
                "GeoPackage",
                "vetorial e raster, moderno, tudo em um arquivo."
              ],
              [
                "GeoJSON",
                "vetorial em texto, próprio para a web."
              ],
              [
                "GeoTIFF",
                "raster padrão para imagens georreferenciadas."
              ]
            ]
          },
          {
            "p": "A biblioteca GDAL/OGR converte entre formatos. `ogr2ogr` converte e reprojeta vetores (inclusive carregando no PostGIS); `gdalinfo` mostra metadados de raster."
          }
        ]
      },
      {
        "id": "coordenadas",
        "title": "Coordenadas, projeções e EPSG",
        "blocks": [
          {
            "p": "Datum é o conjunto de referência que posiciona o elipsoide em relação à Terra. SIRGAS 2000 é oficial no Brasil desde 2005; WGS84 é usado por GPS e web e, na prática, equivale ao SIRGAS 2000 (diferença menor que 1 m); SAD69 é de bases antigas e difere dezenas de metros."
          },
          {
            "p": "Coordenadas geográficas são latitude (norte-sul, -90° a +90°) e longitude (leste-oeste, -180° a +180°). No Brasil, quase sempre ambas são negativas. Graus servem para localizar, não para medir: um grau de longitude tem cerca de 111 km no Equador e encolhe em direção aos polos."
          },
          {
            "p": "Projetar é passar a superfície curva para o plano. Cada projeção escolhe o que preservar: conforme (ângulos e formas — UTM, Mercator), equivalente (áreas — Albers) ou equidistante (distâncias em certas direções)."
          },
          {
            "p": "A UTM divide o planeta em 60 fusos de 6° e trabalha em metros. Em cada fuso, o meridiano central recebe Leste de 500.000 m e, no Hemisfério Sul, o Equador recebe Norte de 10.000.000 m. O fuso de uma longitude sai de: some 180, divida por 6, descarte as casas decimais e some 1."
          },
          {
            "code": [
              "SELECT floor((-49.9 + 180) / 6) + 1 AS fuso;",
              "-- resultado: 22"
            ]
          },
          {
            "dl": [
              [
                "4326",
                "WGS 84 geográfico — graus; GPS, web e troca de dados."
              ],
              [
                "4674",
                "SIRGAS 2000 geográfico — graus; bases oficiais do IBGE."
              ],
              [
                "31982 / 31983 / 31984",
                "SIRGAS 2000 / UTM 22S, 23S e 24S — metros; medir no fuso correto."
              ],
              [
                "3857",
                "Pseudo-Mercator — metros distorcidos; só exibir mapas na web."
              ]
            ]
          },
          {
            "p": "A distorção na prática: um quadrado de 1 km² em UTM mede cerca de 1,018 km² em 3857 perto de Parauapebas (PA) e 1,340 km² em Porto Alegre (RS). Perto do Equador o erro é pequeno, mas cresce com a latitude."
          },
          {
            "ul": [
              "Mapa de fundo na web: Web Mercator (3857).",
              "Medir em um município: UTM do fuso correto.",
              "Medir áreas no país inteiro: Albers Equivalente ou GEOGRAPHY.",
              "Medir distâncias entre cidades distantes: GEOGRAPHY."
            ]
          },
          {
            "note": "Três regras: (1) todo dado precisa de SRC definido e correto; (2) para cruzar camadas, use o mesmo SRC (reprojete com ST_Transform); (3) para medir, use SRC projetado em metros ou o tipo GEOGRAPHY."
          }
        ]
      },
      {
        "id": "postgresql",
        "title": "Bancos relacionais e PostgreSQL",
        "blocks": [
          {
            "p": "O PostgreSQL é um sistema gerenciador de banco de dados relacional, gratuito, robusto e extensível. É essa extensibilidade que permite acrescentar o PostGIS."
          },
          {
            "dl": [
              [
                "Redundância",
                "normalização e chaves evitam repetir o mesmo dado."
              ],
              [
                "Concorrência",
                "MVCC controla duas pessoas alterando ao mesmo tempo."
              ],
              [
                "Integridade",
                "restrições (constraints) recusam valores inválidos."
              ],
              [
                "Segurança",
                "usuários e permissões definem quem vê e altera o quê."
              ],
              [
                "Escala",
                "índices e otimizador de consultas evitam lentidão."
              ]
            ]
          },
          {
            "p": "Os dados ficam em tabelas: cada linha é um registro e cada coluna é um atributo. A chave primária (PK) identifica cada linha de forma única; a chave estrangeira (FK) aponta para a PK de outra tabela e liga as duas."
          },
          {
            "code": [
              "CREATE TABLE equipes (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(60) NOT NULL UNIQUE,",
              "  base VARCHAR(60) NOT NULL",
              ");",
              "",
              "CREATE TABLE ocorrencias (",
              "  id        SERIAL PRIMARY KEY,",
              "  equipe_id INTEGER REFERENCES equipes(id),",
              "  tipo      VARCHAR(30) NOT NULL,",
              "  area_ha   NUMERIC(8,2) CHECK (area_ha > 0),",
              "  situacao  VARCHAR(15) NOT NULL DEFAULT 'aberta'",
              ");"
            ]
          },
          {
            "p": "ACID são as garantias de uma transação: Atomicidade (tudo ou nada), Consistência (as regras nunca são violadas), Isolamento (uma transação não enxerga o trabalho incompleto de outra) e Durabilidade (o confirmado sobrevive a quedas e reinícios)."
          },
          {
            "p": "Organização interna: um servidor PostgreSQL (cluster) contém bancos; cada banco contém schemas; cada schema contém tabelas. A porta padrão é 5432. No psql: `\\l` lista bancos, `\\c` conecta, `\\dt` lista tabelas, `\\d tabela` descreve e `\\q` sai."
          },
          {
            "code": [
              "CREATE DATABASE apostila;",
              "\\c apostila",
              "CREATE EXTENSION postgis;"
            ]
          }
        ]
      },
      {
        "id": "ddl-dml",
        "title": "SQL: criar e alterar dados",
        "blocks": [
          {
            "p": "A SQL se divide em DDL (estrutura: CREATE, ALTER, DROP), DML (conteúdo: INSERT, UPDATE, DELETE) e consulta (SELECT)."
          },
          {
            "dl": [
              [
                "INTEGER",
                "número inteiro — 8400."
              ],
              [
                "SERIAL",
                "inteiro gerado automaticamente — 1, 2, 3..."
              ],
              [
                "NUMERIC(8,2)",
                "decimal exato — 125.50."
              ],
              [
                "VARCHAR(n)",
                "texto com até n caracteres."
              ],
              [
                "CHAR(n)",
                "texto de tamanho fixo — 'PA'."
              ],
              [
                "DATE",
                "data — '2026-08-15'."
              ],
              [
                "BOOLEAN",
                "verdadeiro ou falso."
              ]
            ]
          },
          {
            "code": [
              "CREATE TABLE equipes (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(60) NOT NULL UNIQUE,",
              "  base VARCHAR(60) NOT NULL",
              ");",
              "",
              "CREATE TABLE ocorrencias (",
              "  id         SERIAL PRIMARY KEY,",
              "  equipe_id  INTEGER REFERENCES equipes(id),",
              "  tipo       VARCHAR(30) NOT NULL,",
              "  area_ha    NUMERIC(8,2) CHECK (area_ha > 0),",
              "  situacao   VARCHAR(15) NOT NULL DEFAULT 'aberta'",
              ");"
            ]
          },
          {
            "dl": [
              [
                "PRIMARY KEY",
                "valor único e obrigatório; identifica a linha."
              ],
              [
                "NOT NULL",
                "preenchimento obrigatório."
              ],
              [
                "UNIQUE",
                "não permite valores repetidos."
              ],
              [
                "CHECK (condição)",
                "recusa a linha se a condição for falsa."
              ],
              [
                "REFERENCES tabela(coluna)",
                "o valor precisa existir na outra tabela."
              ],
              [
                "DEFAULT valor",
                "valor usado quando nada é informado."
              ]
            ]
          },
          {
            "code": [
              "INSERT INTO equipes (nome, base) VALUES",
              "  ('Alfa',  'Centro'),",
              "  ('Bravo', 'Serra'),",
              "  ('Delta', 'Ribeirinha');",
              "",
              "INSERT INTO ocorrencias (equipe_id, tipo, area_ha, situacao) VALUES",
              "  (1, 'queimada',     12.50, 'fechada'),",
              "  (1, 'desmatamento', 40.00, 'aberta'),",
              "  (2, 'queimada',      8.00, 'aberta'),",
              "  (2, 'erosão',         3.20, 'fechada'),",
              "  (1, 'queimada',     25.00, 'aberta');"
            ]
          },
          {
            "p": "O banco defende os dados: nome de equipe repetido viola UNIQUE; área negativa viola CHECK; equipe inexistente viola a chave estrangeira."
          },
          {
            "note": "CHECK recusa apenas o que é falso. Se area_ha ficar NULL, a condição é desconhecida e a linha é aceita; para impedir, acrescente NOT NULL."
          },
          {
            "code": [
              "UPDATE ocorrencias SET situacao = 'fechada' WHERE id = 3;",
              "DELETE FROM ocorrencias WHERE id = 3;",
              "ALTER TABLE equipes ADD COLUMN telefone VARCHAR(20);",
              "DROP TABLE equipes;"
            ]
          },
          {
            "note": "UPDATE e DELETE sem WHERE atingem todas as linhas. Antes de executar, rode um SELECT com o mesmo WHERE para conferir o que será afetado."
          }
        ]
      },
      {
        "id": "select",
        "title": "SQL: consultar dados",
        "blocks": [
          {
            "p": "A ordem lógica de processamento é diferente da ordem em que a consulta é escrita: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT."
          },
          {
            "code": [
              "SELECT   colunas e cálculos",
              "FROM     tabela",
              "JOIN     outra_tabela ON condição",
              "WHERE    filtro de linhas",
              "GROUP BY colunas",
              "HAVING   filtro de grupos",
              "ORDER BY colunas",
              "LIMIT    n;"
            ]
          },
          {
            "code": [
              "SELECT id, tipo, area_ha",
              "FROM ocorrencias",
              "WHERE tipo = 'queimada'",
              "ORDER BY area_ha DESC",
              "LIMIT 2;"
            ]
          },
          {
            "p": "No filtro podem ser usados `=`, `<>`, `<`, `>`, `AND`, `OR`, `NOT`, `IN (...)`, `BETWEEN`, `LIKE` (com `%`) e `IS NULL`."
          },
          {
            "p": "Agregações: COUNT conta, SUM soma, AVG calcula a média, MIN e MAX devolvem os extremos. Com GROUP BY, o cálculo é feito por grupo."
          },
          {
            "code": [
              "SELECT tipo, COUNT(*) AS qtd, SUM(area_ha) AS total_ha",
              "FROM ocorrencias",
              "GROUP BY tipo",
              "ORDER BY total_ha DESC;"
            ]
          },
          {
            "code": [
              "SELECT tipo, SUM(area_ha) AS total_ha",
              "FROM ocorrencias",
              "WHERE situacao = 'aberta'",
              "GROUP BY tipo",
              "HAVING SUM(area_ha) > 30;"
            ]
          },
          {
            "note": "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos depois das somas e contagens. Por isso uma agregação pode aparecer no HAVING, mas não no WHERE."
          },
          {
            "dl": [
              [
                "INNER JOIN",
                "apenas as linhas que têm par nas duas tabelas."
              ],
              [
                "LEFT JOIN",
                "todas as linhas da esquerda; sem par, a direita fica nula."
              ],
              [
                "CROSS JOIN",
                "todas as combinações possíveis."
              ]
            ]
          },
          {
            "code": [
              "SELECT e.nome, COUNT(*) AS conta_linhas, COUNT(o.id) AS conta_ocorrencias",
              "FROM equipes e",
              "LEFT JOIN ocorrencias o ON o.equipe_id = e.id",
              "GROUP BY e.nome",
              "ORDER BY e.nome;"
            ]
          },
          {
            "note": "COUNT(*) conta a linha vazia que o LEFT JOIN criou para a equipe sem ocorrência; COUNT(o.id) ignora nulos e devolve zero, que é a resposta correta."
          },
          {
            "code": [
              "SELECT id, tipo, area_ha",
              "FROM ocorrencias",
              "WHERE area_ha > (SELECT AVG(area_ha) FROM ocorrencias)",
              "ORDER BY area_ha DESC;"
            ]
          }
        ]
      },
      {
        "id": "transacoes",
        "title": "Transações e views",
        "blocks": [
          {
            "p": "Uma transação reúne vários comandos em uma unidade indivisível. `BEGIN` inicia; `COMMIT` confirma tudo de modo permanente; `ROLLBACK` desfaz tudo desde o BEGIN."
          },
          {
            "code": [
              "BEGIN;",
              "UPDATE equipes SET base = 'Desconhecida';",
              "ROLLBACK;",
              "SELECT nome, base FROM equipes ORDER BY id;  -- nada mudou",
              "",
              "BEGIN;",
              "UPDATE equipes SET base = 'Porto' WHERE nome = 'Delta';",
              "COMMIT;"
            ]
          },
          {
            "note": "Fora de um BEGIN, cada comando é uma transação própria, confirmada imediatamente. Em alterações delicadas, abra uma transação, confira com SELECT e só então dê COMMIT. Se um comando falha no meio, o PostgreSQL recusa os seguintes até o ROLLBACK."
          },
          {
            "p": "Uma view é uma consulta salva com nome, usada como tabela. A view comum recalcula tudo a cada uso; a view materializada guarda o resultado pronto e precisa ser atualizada com REFRESH MATERIALIZED VIEW."
          },
          {
            "code": [
              "CREATE VIEW resumo_equipes AS",
              "SELECT e.nome, COUNT(o.id) AS qtd, COALESCE(SUM(o.area_ha), 0) AS total_ha",
              "FROM equipes e",
              "LEFT JOIN ocorrencias o ON o.equipe_id = e.id",
              "GROUP BY e.nome;",
              "",
              "SELECT * FROM resumo_equipes ORDER BY qtd DESC;"
            ]
          },
          {
            "p": "COALESCE troca o nulo por zero. Views materializadas são úteis em análises espaciais pesadas, porque evitam recalcular tudo a cada consulta."
          }
        ]
      },
      {
        "id": "postgis",
        "title": "Conhecendo o PostGIS",
        "blocks": [
          {
            "p": "O PostGIS é uma extensão do PostgreSQL; não substitui o banco, acrescenta recursos espaciais seguindo os padrões do OGC (Open Geospatial Consortium)."
          },
          {
            "dl": [
              [
                "GEOMETRY e GEOGRAPHY",
                "guardar pontos, linhas e polígonos em colunas."
              ],
              [
                "Funções ST_*",
                "medir, relacionar, transformar e processar."
              ],
              [
                "Índices espaciais",
                "consultar milhões de feições com rapidez."
              ],
              [
                "spatial_ref_sys",
                "catálogo dos sistemas de referência (SRID)."
              ],
              [
                "geometry_columns",
                "view que cataloga as colunas espaciais do banco."
              ]
            ]
          },
          {
            "code": [
              "CREATE EXTENSION postgis;",
              "SELECT PostGIS_Full_Version();"
            ]
          },
          {
            "note": "Ativar a extensão em um banco não a ativa nos outros. Se aparecer erro dizendo que o tipo geometry ou a função ST_* não existe, verifique se o CREATE EXTENSION foi executado naquele banco."
          },
          {
            "p": "WKT (Well-Known Text) é a forma legível de escrever uma geometria; internamente o banco usa WKB (binário). Tipos: POINT, LINESTRING, POLYGON, MULTIPOINT, MULTIPOLYGON, GEOMETRYCOLLECTION."
          },
          {
            "dl": [
              [
                "POINT",
                "POINT(-48.50 -1.45)"
              ],
              [
                "LINESTRING",
                "LINESTRING(0 0, 5 5, 9 4)"
              ],
              [
                "POLYGON",
                "POLYGON((0 0, 4 0, 4 3, 0 3, 0 0))"
              ],
              [
                "POLYGON com buraco",
                "POLYGON((0 0, 9 0, 9 9, 0 9, 0 0), (3 3, 5 3, 5 5, 3 5, 3 3))"
              ],
              [
                "MULTIPOINT",
                "MULTIPOINT((1 1), (2 3))"
              ]
            ]
          },
          {
            "ul": [
              "X vem antes de Y: primeiro longitude (ou Leste), depois latitude (ou Norte).",
              "Entre X e Y vai um espaço; entre pontos, vírgula; decimal com ponto.",
              "Polígono usa parênteses duplos: cada par interno delimita um anel (contorno e buracos).",
              "O anel precisa fechar: o último ponto repete o primeiro."
            ]
          },
          {
            "code": [
              "SELECT ST_GeomFromText('POLYGON((0 0, 4 0, 4 3, 0 3))', 31982);",
              "-- ERRO: geometry contains non-closed rings"
            ]
          },
          {
            "p": "Inverter longitude e latitude não gera erro, o que é mais perigoso: o dado apenas aparece no lugar errado do mapa."
          },
          {
            "dl": [
              [
                "GEOMETRY",
                "plano cartesiano; unidade do SRC (metros ou graus); mais rápido, todas as funções; ideal para áreas limitadas em UTM."
              ],
              [
                "GEOGRAPHY",
                "superfície curva (elipsoide); sempre metros; mais lento, menos funções; ideal para longas distâncias e dados globais."
              ]
            ]
          },
          {
            "code": [
              "WITH p AS (",
              "  SELECT ST_SetSRID(ST_MakePoint(-48.50, -1.45), 4326) AS belem,",
              "         ST_SetSRID(ST_MakePoint(-46.63, -23.55), 4326) AS sao_paulo",
              ")",
              "SELECT round(ST_Distance(belem, sao_paulo)::numeric, 2) AS geometry_em_graus,",
              "       round((ST_Distance(belem::geography, sao_paulo::geography) / 1000)::numeric) AS geography_em_km",
              "FROM p;"
            ]
          }
        ]
      },
      {
        "id": "tabelas-espaciais",
        "title": "Tabelas espaciais",
        "blocks": [
          {
            "p": "Uma tabela espacial é uma tabela comum com uma coluna de geometria. A declaração `GEOMETRY(tipo, SRID)` restringe o que pode ser gravado."
          },
          {
            "code": [
              "CREATE TABLE zonas (",
              "  id        SERIAL PRIMARY KEY,",
              "  nome      VARCHAR(40) NOT NULL,",
              "  moradores INTEGER CHECK (moradores >= 0),",
              "  geom      GEOMETRY(Polygon, 31982)",
              ");",
              "",
              "CREATE TABLE nascentes (",
              "  id     SERIAL PRIMARY KEY,",
              "  nome   VARCHAR(40) NOT NULL,",
              "  vazao  NUMERIC(6,2),",
              "  geom   GEOMETRY(Point, 31982)",
              ");",
              "",
              "CREATE TABLE fazendas (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(40) NOT NULL,",
              "  geom GEOMETRY(Polygon, 31982)",
              ");",
              "",
              "CREATE TABLE corregos (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(40) NOT NULL,",
              "  geom GEOMETRY(LineString, 31982)",
              ");"
            ]
          },
          {
            "p": "Para povoar: `ST_MakePoint` cria pontos, `ST_MakeEnvelope` cria retângulos a partir dos cantos e `ST_GeomFromText` lê qualquer WKT."
          },
          {
            "code": [
              "INSERT INTO zonas (nome, moradores, geom) VALUES",
              "  ('Norte', 3200, ST_MakeEnvelope(620000, 9330000, 622000, 9332000, 31982)),",
              "  ('Leste', 8400, ST_MakeEnvelope(622000, 9330000, 624000, 9332000, 31982)),",
              "  ('Oeste', 6100, ST_MakeEnvelope(620000, 9328000, 622000, 9330000, 31982)),",
              "  ('Sul',   1500, ST_MakeEnvelope(622000, 9328000, 624000, 9330000, 31982));",
              "",
              "INSERT INTO nascentes (nome, vazao, geom) VALUES",
              "  ('Olho d''Água', 2.50, ST_SetSRID(ST_MakePoint(620500, 9331200), 31982)),",
              "  ('Buriti',       1.80, ST_SetSRID(ST_MakePoint(621100, 9330900), 31982)),",
              "  ('Ipê',          3.10, ST_SetSRID(ST_MakePoint(623100, 9330600), 31982)),",
              "  ('Mangueira',    0.90, ST_SetSRID(ST_MakePoint(620800, 9328900), 31982)),",
              "  ('Pedra Azul',   1.20, ST_SetSRID(ST_MakePoint(621700, 9328400), 31982));"
            ]
          },
          {
            "dl": [
              [
                "ST_AsText(geom)",
                "WKT legível."
              ],
              [
                "ST_AsGeoJSON(geom)",
                "GeoJSON para aplicações web."
              ],
              [
                "ST_X(ponto), ST_Y(ponto)",
                "coordenadas de um ponto."
              ],
              [
                "ST_SRID(geom)",
                "SRID da geometria."
              ],
              [
                "ST_GeometryType(geom)",
                "tipo da geometria."
              ]
            ]
          },
          {
            "p": "Tentar gravar uma linha em uma coluna de pontos gera erro de tipo; gravar um SRID diferente do declarado gera erro de SRID. O banco protege a integridade espacial."
          },
          {
            "dl": [
              [
                "ST_SetSRID(geom, srid)",
                "só troca o rótulo do SRID; as coordenadas não mudam. Use quando o dado veio sem SRID e você sabe qual é."
              ],
              [
                "ST_Transform(geom, srid)",
                "recalcula as coordenadas de um SRC para outro. Use para reprojetar, por exemplo para UTM antes de medir."
              ]
            ]
          },
          {
            "note": "Trocar o rótulo sem converter corrompe o dado: as coordenadas continuam em metros, mas passam a ser interpretadas como graus."
          }
        ]
      },
      {
        "id": "funcoes",
        "title": "Funções espaciais",
        "blocks": [
          {
            "dl": [
              [
                "Construir",
                "ST_MakePoint, ST_GeomFromText, ST_MakeEnvelope."
              ],
              [
                "Medir",
                "ST_Area, ST_Length, ST_Perimeter, ST_Distance."
              ],
              [
                "Relacionar",
                "ST_Intersects, ST_Contains, ST_Within, ST_Touches, ST_DWithin."
              ],
              [
                "Processar",
                "ST_Buffer, ST_Union, ST_Intersection, ST_Difference, ST_Centroid."
              ],
              [
                "Validar",
                "ST_IsValid, ST_IsValidReason, ST_MakeValid."
              ]
            ]
          },
          {
            "p": "As medidas saem na unidade do SRC. Em UTM: comprimento em metros e área em metros quadrados. Para converter: m² → ha divida por 10.000; m² → km² por 1.000.000; m → km por 1.000."
          },
          {
            "code": [
              "SELECT nome, ST_Area(geom) AS m2, ST_Area(geom) / 10000 AS hectares,",
              "       ST_Perimeter(geom) AS perimetro_m",
              "FROM fazendas ORDER BY id;"
            ]
          },
          {
            "p": "Se a tabela estiver em graus (4326 ou 4674), reprojete antes: `ST_Area(ST_Transform(geom, 31982))`."
          },
          {
            "dl": [
              [
                "ST_Intersects(a, b)",
                "têm ao menos um ponto em comum."
              ],
              [
                "ST_Disjoint(a, b)",
                "não têm nenhum ponto em comum."
              ],
              [
                "ST_Contains(a, b)",
                "A contém B por inteiro."
              ],
              [
                "ST_Within(a, b)",
                "A está inteiramente dentro de B."
              ],
              [
                "ST_Touches(a, b)",
                "só as bordas se encontram."
              ],
              [
                "ST_DWithin(a, b, d)",
                "a distância entre A e B é de até d."
              ]
            ]
          },
          {
            "note": "A ordem importa em ST_Contains e ST_Within: ST_Contains(zona, nascente) equivale a ST_Within(nascente, zona). Inverter os argumentos não dá erro, mas deixa de encontrar resultados."
          },
          {
            "code": [
              "SELECT f.nome AS fazenda, c.nome AS corrego",
              "FROM fazendas f",
              "JOIN corregos c ON ST_Intersects(f.geom, c.geom);"
            ]
          },
          {
            "p": "Isto é um join espacial: em vez de comparar chaves, o ON compara posições."
          },
          {
            "dl": [
              [
                "ST_Buffer(g, d)",
                "área de influência a até d unidades de g."
              ],
              [
                "ST_Union(a, b) ou ST_Union(coluna)",
                "fusão em uma só geometria."
              ],
              [
                "ST_Intersection(a, b)",
                "parte comum a A e B."
              ],
              [
                "ST_Difference(a, b)",
                "parte de A que não está em B."
              ],
              [
                "ST_Centroid(g)",
                "ponto central."
              ]
            ]
          },
          {
            "code": [
              "SELECT f.nome AS fazenda, z.nome AS zona,",
              "       ST_Area(ST_Intersection(f.geom, z.geom)) / 10000 AS hectares",
              "FROM fazendas f",
              "JOIN zonas z ON ST_Intersects(f.geom, z.geom)",
              "ORDER BY f.nome, z.nome;"
            ]
          },
          {
            "note": "ST_Intersects (com s) responde sim ou não; ST_Intersection (com tion) devolve a geometria comum. O padrão eficiente usa a primeira no JOIN e a segunda no SELECT."
          },
          {
            "code": [
              "WITH g AS (",
              "  SELECT ST_GeomFromText('POLYGON((0 0, 2 2, 2 0, 0 2, 0 0))') AS p",
              ")",
              "SELECT ST_IsValid(p) AS valido, ST_IsValidReason(p) AS motivo,",
              "       ST_AsText(ST_MakeValid(p)) AS corrigido",
              "FROM g;"
            ]
          }
        ]
      },
      {
        "id": "indices",
        "title": "Índices e desempenho",
        "blocks": [
          {
            "p": "Comparar 100 mil fazendas com 50 mil nascentes par a par exigiria cinco bilhões de testes. O índice espacial evita quase todos eles."
          },
          {
            "p": "Cada geometria é resumida pelo menor retângulo que a envolve (bounding box). A busca tem duas fases: filtro (compara retângulos e descarta quase tudo) e refinamento (teste geométrico exato só nos candidatos)."
          },
          {
            "code": [
              "CREATE INDEX idx_zonas_geom     ON zonas     USING GIST (geom);",
              "CREATE INDEX idx_nascentes_geom ON nascentes USING GIST (geom);",
              "CREATE INDEX idx_fazendas_geom  ON fazendas  USING GIST (geom);",
              "CREATE INDEX idx_corregos_geom  ON corregos  USING GIST (geom);",
              "",
              "VACUUM ANALYZE fazendas;"
            ]
          },
          {
            "note": "O USING GIST é indispensável. Sem ele, o PostgreSQL cria um índice B-tree, próprio para números e textos, que não ajuda nas buscas espaciais."
          },
          {
            "p": "EXPLAIN ANALYZE executa a consulta e mostra o plano. Procure por Index Scan (usou o índice) ou Seq Scan (leu a tabela inteira). Em tabelas muito pequenas, o otimizador pode preferir Seq Scan; isso é normal."
          },
          {
            "dl": [
              [
                "Evite ST_Distance(a,b) < d",
                "prefira ST_DWithin(a,b,d): a primeira calcula todos os pares; a segunda filtra pelo índice."
              ],
              [
                "Evite ST_Intersects(ST_Buffer(a,d), b)",
                "prefira ST_DWithin(a,b,d): criar o buffer é caro e desnecessário para testar distância."
              ],
              [
                "Evite ST_Transform(coluna, srid) no filtro",
                "guarde a coluna já no SRC certo; o índice foi feito sobre a coluna original."
              ]
            ]
          },
          {
            "dl": [
              [
                "GiST",
                "precisão alta por linha, índice grande, construção cara, uso geral, suporta vizinho mais próximo (<->)."
              ],
              [
                "BRIN",
                "aproximado por bloco, minúsculo, construção barata, exige ordem espacial no disco; só para tabelas gigantescas, estáticas e ordenadas."
              ]
            ]
          },
          {
            "note": "Regra prática: comece sempre com GiST. Pense em BRIN apenas para bilhões de pontos estáticos e ordenados por proximidade."
          }
        ]
      },
      {
        "id": "casos",
        "title": "Casos práticos de análise espacial",
        "blocks": [
          {
            "p": "Os problemas reais se resolvem combinando poucos padrões. Estes são os principais da apostila."
          },
          {
            "p": "1) Contar pontos em polígonos, incluindo zonas sem nenhum (LEFT JOIN + COUNT(n.id)):"
          },
          {
            "code": [
              "SELECT z.nome AS zona, COUNT(n.id) AS nascentes",
              "FROM zonas z",
              "LEFT JOIN nascentes n ON ST_Contains(z.geom, n.geom)",
              "GROUP BY z.id, z.nome",
              "ORDER BY nascentes DESC, z.nome;"
            ]
          },
          {
            "p": "2) Ponto em polígono: o ponto vem em graus e precisa ser convertido para o SRC da tabela."
          },
          {
            "code": [
              "SELECT nome FROM zonas",
              "WHERE ST_Contains(geom,",
              "  ST_Transform(ST_SetSRID(ST_MakePoint(-49.9050, -6.0600), 4326), 31982));"
            ]
          },
          {
            "p": "3) Faixa de influência: ST_DWithin filtra com o índice e ST_Distance calcula o valor só dos que passaram."
          },
          {
            "code": [
              "SELECT n.nome, round(ST_Distance(n.geom, c.geom)::numeric, 1) AS dist_m",
              "FROM nascentes n",
              "JOIN corregos c ON ST_DWithin(n.geom, c.geom, 300)",
              "ORDER BY dist_m;"
            ]
          },
          {
            "p": "4) Vizinho mais próximo: o operador <-> ordena por distância usando o índice GiST, e o LATERAL repete a busca para cada linha."
          },
          {
            "code": [
              "SELECT n.nome AS nascente, v.nome AS fazenda,",
              "       round(ST_Distance(n.geom, v.geom)::numeric) AS dist_m",
              "FROM nascentes n",
              "CROSS JOIN LATERAL (",
              "  SELECT f.nome, f.geom FROM fazendas f",
              "  ORDER BY n.geom <-> f.geom",
              "  LIMIT 1",
              ") AS v",
              "ORDER BY dist_m DESC, n.nome;"
            ]
          },
          {
            "p": "5) Densidade: moradores por km² em cada zona."
          },
          {
            "code": [
              "SELECT nome, round((moradores / (ST_Area(geom) / 1000000))::numeric) AS por_km2",
              "FROM zonas",
              "ORDER BY por_km2 DESC;"
            ]
          },
          {
            "p": "6) Filtrar grupos em um join espacial: zonas com vazão total acima de 3 L/s."
          },
          {
            "code": [
              "SELECT z.nome, SUM(n.vazao) AS vazao_total",
              "FROM zonas z",
              "JOIN nascentes n ON ST_Contains(z.geom, n.geom)",
              "GROUP BY z.id, z.nome",
              "HAVING SUM(n.vazao) > 3",
              "ORDER BY vazao_total DESC;"
            ]
          }
        ]
      },
      {
        "id": "integrador",
        "title": "Projeto integrador: áreas livres para uso",
        "blocks": [
          {
            "p": "A lei exige proteger uma faixa em torno de nascentes e córregos: a Área de Preservação Permanente (APP). Adote 50 m em torno das nascentes e 30 m de cada lado do córrego. Quanto de cada fazenda pode ser usado?"
          },
          {
            "p": "Etapa 1 — criar e unir as faixas. ST_Buffer cria a faixa; ST_Union funde as sobreposições para nenhuma área ser contada duas vezes."
          },
          {
            "code": [
              "CREATE TABLE app AS",
              "SELECT ST_Union(faixa) AS geom",
              "FROM (",
              "  SELECT ST_Buffer(geom, 50) AS faixa FROM nascentes",
              "  UNION ALL",
              "  SELECT ST_Buffer(geom, 30) AS faixa FROM corregos",
              ") AS t;",
              "",
              "SELECT round((ST_Area(geom) / 10000)::numeric, 2) AS app_total_ha FROM app;"
            ]
          },
          {
            "p": "Etapa 2 — medir o conflito: a interseção entre cada fazenda e a APP mostra a área protegida dentro dela."
          },
          {
            "code": [
              "SELECT f.nome,",
              "       round((ST_Area(ST_Intersection(f.geom, a.geom)) / 10000)::numeric, 2) AS app_ha",
              "FROM fazendas f",
              "JOIN app a ON ST_Intersects(f.geom, a.geom)",
              "ORDER BY app_ha DESC;"
            ]
          },
          {
            "p": "Etapa 3 — subtrair: a diferença devolve a parte da fazenda que não está na APP."
          },
          {
            "code": [
              "CREATE TABLE area_util AS",
              "SELECT f.id, f.nome, ST_Difference(f.geom, a.geom) AS geom",
              "FROM fazendas f CROSS JOIN app a;"
            ]
          },
          {
            "p": "Etapa 4 — apresentar o resultado em hectares e percentual utilizável."
          },
          {
            "code": [
              "SELECT f.nome,",
              "       ST_Area(f.geom) / 10000 AS total_ha,",
              "       round((ST_Area(u.geom) / 10000)::numeric, 2) AS util_ha,",
              "       round((100 * ST_Area(u.geom) / ST_Area(f.geom))::numeric, 1) AS pct_util",
              "FROM fazendas f",
              "JOIN area_util u ON u.id = f.id",
              "ORDER BY pct_util;"
            ]
          },
          {
            "note": "O mesmo roteiro (buffer, união, diferença, interseção) resolve muitos outros problemas. Trocando nascentes por postos de saúde e fazendas por bairros, descobre-se quem está longe do atendimento."
          }
        ]
      },
      {
        "id": "raster",
        "title": "Raster e sensoriamento remoto",
        "blocks": [
          {
            "dl": [
              [
                "Espacial",
                "tamanho do pixel no terreno. Sentinel-2: 10 m; Landsat 8/9: 30 m; comerciais: menos de 1 m."
              ],
              [
                "Espectral",
                "número e largura das bandas. Vermelho e infravermelho próximo viabilizam o NDVI."
              ],
              [
                "Temporal",
                "frequência de revisita. Sentinel-2: cerca de 5 dias; Landsat: 16 dias."
              ],
              [
                "Radiométrica",
                "níveis de brilho, em bits. 8 bits = 256 níveis; 12 bits = 4.096 níveis."
              ]
            ]
          },
          {
            "p": "A vegetação sadia absorve luz vermelha e reflete muito o infravermelho próximo (NIR). O NDVI aproveita essa diferença. O resultado vai de -1 a +1: acima de 0,6 indica vegetação densa; perto de zero, solo exposto; negativo costuma indicar água, nuvem ou sombra."
          },
          {
            "code": [
              "NDVI = (NIR - Vermelho) / (NIR + Vermelho)",
              "",
              "-- Exemplo: NIR = 0,50 e vermelho = 0,10",
              "-- (0,50 - 0,10) / (0,50 + 0,10) = 0,40 / 0,60 = 0,67"
            ]
          },
          {
            "dl": [
              [
                "NDVI",
                "(NIR − Vermelho) / (NIR + Vermelho) — vegetação."
              ],
              [
                "NDWI",
                "(Verde − NIR) / (Verde + NIR) — corpos d'água."
              ],
              [
                "SAVI",
                "(NIR − V) / (NIR + V + L) × (1 + L), com L = 0,5 — vegetação rala sobre solo exposto."
              ]
            ]
          },
          {
            "p": "Desde o PostGIS 3, o raster é uma extensão à parte: `CREATE EXTENSION postgis_raster;`."
          },
          {
            "dl": [
              [
                "ST_Value(rast, ponto)",
                "valor da célula em um ponto."
              ],
              [
                "ST_Clip(rast, geom)",
                "recorta o raster por uma geometria."
              ],
              [
                "ST_SummaryStats(rast)",
                "contagem, soma, média, desvio, mínimo e máximo."
              ],
              [
                "ST_MapAlgebra(...)",
                "álgebra de mapas, célula a célula."
              ],
              [
                "ST_Reclass(...)",
                "reclassifica valores em faixas."
              ]
            ]
          },
          {
            "p": "Estatística zonal resume os valores do raster dentro de cada polígono. Lendo de dentro para fora: o JOIN seleciona os trechos que tocam a fazenda; ST_Clip recorta; ST_SummaryStats calcula as estatísticas das células que sobraram."
          },
          {
            "code": [
              "SELECT f.nome, (s.st).min AS alt_min, (s.st).max AS alt_max",
              "FROM fazendas f",
              "JOIN elevacao r ON ST_Intersects(r.rast, f.geom)",
              "CROSS JOIN LATERAL (",
              "  SELECT ST_SummaryStats(ST_Clip(r.rast, f.geom)) AS st",
              ") AS s;"
            ]
          },
          {
            "note": "Plataformas como Google Earth Engine e Sentinel Hub processam imagens na nuvem, sem baixar tudo para o computador."
          }
        ]
      },
      {
        "id": "praticar",
        "title": "Praticar SQL/PostGIS (do zero)",
        "blocks": [
          {
            "p": "Crie um banco e rode o script de preparação uma vez. Depois faça os exercícios na ordem; cada um usa as tabelas equipes, ocorrencias, zonas, nascentes, fazendas e corregos."
          },
          {
            "code": [
              "CREATE DATABASE apostila;",
              "\\c apostila",
              "CREATE EXTENSION postgis;",
              "",
              "CREATE TABLE equipes (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(60) NOT NULL UNIQUE,",
              "  base VARCHAR(60) NOT NULL",
              ");",
              "",
              "CREATE TABLE ocorrencias (",
              "  id        SERIAL PRIMARY KEY,",
              "  equipe_id INTEGER REFERENCES equipes(id),",
              "  tipo      VARCHAR(30) NOT NULL,",
              "  area_ha   NUMERIC(8,2) CHECK (area_ha > 0),",
              "  situacao  VARCHAR(15) NOT NULL DEFAULT 'aberta'",
              ");",
              "",
              "CREATE TABLE zonas (",
              "  id        SERIAL PRIMARY KEY,",
              "  nome      VARCHAR(40) NOT NULL,",
              "  moradores INTEGER CHECK (moradores >= 0),",
              "  geom      GEOMETRY(Polygon, 31982)",
              ");",
              "",
              "CREATE TABLE nascentes (",
              "  id    SERIAL PRIMARY KEY,",
              "  nome  VARCHAR(40) NOT NULL,",
              "  vazao NUMERIC(6,2),",
              "  geom  GEOMETRY(Point, 31982)",
              ");",
              "",
              "CREATE TABLE fazendas (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(40) NOT NULL,",
              "  geom GEOMETRY(Polygon, 31982)",
              ");",
              "",
              "CREATE TABLE corregos (",
              "  id   SERIAL PRIMARY KEY,",
              "  nome VARCHAR(40) NOT NULL,",
              "  geom GEOMETRY(LineString, 31982)",
              ");"
            ]
          },
          {
            "code": [
              "INSERT INTO equipes (nome, base) VALUES",
              "  ('Alfa', 'Centro'), ('Bravo', 'Serra'), ('Delta', 'Ribeirinha');",
              "",
              "INSERT INTO ocorrencias (equipe_id, tipo, area_ha, situacao) VALUES",
              "  (1, 'queimada', 12.50, 'fechada'),",
              "  (1, 'desmatamento', 40.00, 'aberta'),",
              "  (2, 'queimada', 8.00, 'aberta'),",
              "  (2, 'erosão', 3.20, 'fechada'),",
              "  (1, 'queimada', 25.00, 'aberta');",
              "",
              "INSERT INTO zonas (nome, moradores, geom) VALUES",
              "  ('Norte', 3200, ST_MakeEnvelope(620000, 9330000, 622000, 9332000, 31982)),",
              "  ('Leste', 8400, ST_MakeEnvelope(622000, 9330000, 624000, 9332000, 31982)),",
              "  ('Oeste', 6100, ST_MakeEnvelope(620000, 9328000, 622000, 9330000, 31982)),",
              "  ('Sul',   1500, ST_MakeEnvelope(622000, 9328000, 624000, 9330000, 31982));"
            ]
          },
          {
            "ul": [
              "`SELECT colunas FROM tabela;` — ler.",
              "`SELECT ... WHERE condição;` — filtrar.",
              "`SELECT ... ORDER BY coluna DESC LIMIT n;` — ordenar e limitar.",
              "`SELECT coluna, COUNT(*) FROM tabela GROUP BY coluna;` — agrupar e contar.",
              "`SELECT ... FROM a JOIN b ON a.id = b.a_id;` — juntar tabelas.",
              "`INSERT INTO tabela (colunas) VALUES (valores);` — inserir.",
              "`UPDATE tabela SET coluna = valor WHERE condição;` — atualizar.",
              "`DELETE FROM tabela WHERE condição;` — apagar."
            ]
          },
          {
            "practiceMeta": true
          },
          {
            "exercise": {
              "id": "bd-ex-01",
              "level": "SQL",
              "title": "Filtrar e ordenar",
              "prompt": "Liste o tipo e a área das ocorrências abertas, da maior para a menor.",
              "hint": "Use WHERE situacao = 'aberta' e ORDER BY area_ha DESC.",
              "solution": [
                "SELECT tipo, area_ha",
                "FROM ocorrencias",
                "WHERE situacao = 'aberta'",
                "ORDER BY area_ha DESC;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-02",
              "level": "SQL",
              "title": "Média por grupo",
              "prompt": "Mostre a área média das ocorrências por situação (aberta ou fechada).",
              "hint": "Use AVG(area_ha) e GROUP BY situacao.",
              "solution": [
                "SELECT situacao, round(AVG(area_ha), 2) AS media",
                "FROM ocorrencias",
                "GROUP BY situacao;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-03",
              "level": "SQL",
              "title": "Filtrar grupos",
              "prompt": "Liste as equipes que atenderam mais de duas ocorrências.",
              "hint": "Junte equipes e ocorrências, agrupe por equipe e use HAVING COUNT(*) > 2.",
              "solution": [
                "SELECT e.nome, COUNT(*) AS qtd",
                "FROM equipes e",
                "JOIN ocorrencias o ON o.equipe_id = e.id",
                "GROUP BY e.nome",
                "HAVING COUNT(*) > 2;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-04",
              "level": "Transação",
              "title": "Desfazer",
              "prompt": "Dentro de uma transação, exclua todas as ocorrências, confira com SELECT e desfaça a operação.",
              "hint": "BEGIN; DELETE; SELECT COUNT(*); ROLLBACK;",
              "solution": [
                "BEGIN;",
                "DELETE FROM ocorrencias;",
                "SELECT COUNT(*) FROM ocorrencias;",
                "ROLLBACK;",
                "SELECT COUNT(*) AS apos_rollback FROM ocorrencias;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-05",
              "level": "PostGIS",
              "title": "Ler coordenadas",
              "prompt": "Mostre o nome e as coordenadas (longitude e latitude, em EPSG 4326) de cada nascente.",
              "hint": "Reprojete com ST_Transform(geom, 4326) e use ST_X/ST_Y.",
              "solution": [
                "SELECT nome,",
                "  round(ST_X(ST_Transform(geom, 4326))::numeric, 4) AS lon,",
                "  round(ST_Y(ST_Transform(geom, 4326))::numeric, 4) AS lat",
                "FROM nascentes",
                "ORDER BY id;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-06",
              "level": "PostGIS",
              "title": "Dentro de",
              "prompt": "Liste as nascentes que estão dentro de alguma fazenda, com o nome da fazenda.",
              "hint": "Use JOIN com ST_Within(n.geom, f.geom).",
              "solution": [
                "SELECT n.nome AS nascente, f.nome AS fazenda",
                "FROM nascentes n",
                "JOIN fazendas f ON ST_Within(n.geom, f.geom);"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-07",
              "level": "PostGIS",
              "title": "Linha por zona",
              "prompt": "Quantos quilômetros do córrego passam dentro de cada zona?",
              "hint": "A interseção de linha com polígono é uma linha; use ST_Length e divida por 1000.",
              "solution": [
                "SELECT z.nome,",
                "  round((ST_Length(ST_Intersection(c.geom, z.geom)) / 1000)::numeric, 2) AS km",
                "FROM zonas z",
                "JOIN corregos c ON ST_Intersects(c.geom, z.geom)",
                "ORDER BY km DESC;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-08",
              "level": "Análise",
              "title": "Buffer sem sobreposição",
              "prompt": "Calcule a área total, em hectares, a até 500 m de alguma nascente, sem contar sobreposições.",
              "hint": "ST_Buffer em cada nascente, ST_Union para fundir e ST_Area para medir.",
              "solution": [
                "SELECT round((ST_Area(ST_Union(ST_Buffer(geom, 500))) / 10000)::numeric, 1) AS ha",
                "FROM nascentes;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-09",
              "level": "DDL",
              "title": "Tabela espacial",
              "prompt": "Crie a tabela postos com id, nome e geom (ponto em SIRGAS 2000, EPSG 4674) e o índice espacial GiST.",
              "hint": "Use GEOMETRY(Point, 4674) e CREATE INDEX ... USING GIST (geom).",
              "solution": [
                "CREATE TABLE postos (",
                "  id SERIAL PRIMARY KEY,",
                "  nome VARCHAR(100) NOT NULL,",
                "  geom GEOMETRY(Point, 4674)",
                ");",
                "",
                "CREATE INDEX idx_postos_geom ON postos USING GIST (geom);"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-10",
              "level": "DDL",
              "title": "Inserir ponto",
              "prompt": "Insira o 'Posto Centro' na longitude -49.90 e latitude -6.07, com SRID 4674.",
              "hint": "Use ST_SetSRID(ST_MakePoint(lon, lat), 4674).",
              "solution": [
                "INSERT INTO postos (nome, geom)",
                "VALUES ('Posto Centro',",
                "  ST_SetSRID(ST_MakePoint(-49.90, -6.07), 4674));"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-11",
              "level": "Índice",
              "title": "Índice e estatísticas",
              "prompt": "Crie o índice GiST da coluna geom da tabela postos e atualize as estatísticas.",
              "hint": "CREATE INDEX ... USING GIST (geom); depois VACUUM ANALYZE postos;",
              "solution": [
                "CREATE INDEX idx_postos_geom ON postos USING GIST (geom);",
                "VACUUM ANALYZE postos;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-12",
              "level": "Análise",
              "title": "Contar por zona",
              "prompt": "Conte as nascentes por zona, incluindo zonas sem nenhuma.",
              "hint": "LEFT JOIN com ST_Contains e COUNT(n.id).",
              "solution": [
                "SELECT z.nome AS zona, COUNT(n.id) AS nascentes",
                "FROM zonas z",
                "LEFT JOIN nascentes n ON ST_Contains(z.geom, n.geom)",
                "GROUP BY z.id, z.nome",
                "ORDER BY nascentes DESC, z.nome;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-13",
              "level": "Análise",
              "title": "Ponto em polígono",
              "prompt": "Descubra em qual zona está o ponto de longitude -49.9050 e latitude -6.0600.",
              "hint": "Informe o SRID 4326, converta para 31982 e use ST_Contains.",
              "solution": [
                "SELECT nome FROM zonas",
                "WHERE ST_Contains(geom,",
                "  ST_Transform(ST_SetSRID(ST_MakePoint(-49.9050, -6.0600), 4326), 31982));"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-14",
              "level": "Análise",
              "title": "Vizinho mais próximo",
              "prompt": "Encontre a fazenda mais próxima de cada nascente usando KNN e LATERAL.",
              "hint": "ORDER BY n.geom <-> f.geom LIMIT 1 dentro do LATERAL.",
              "solution": [
                "SELECT n.nome AS nascente, v.nome AS fazenda,",
                "  round(ST_Distance(n.geom, v.geom)::numeric) AS dist_m",
                "FROM nascentes n",
                "CROSS JOIN LATERAL (",
                "  SELECT f.nome, f.geom FROM fazendas f",
                "  ORDER BY n.geom <-> f.geom",
                "  LIMIT 1",
                ") AS v",
                "ORDER BY dist_m DESC, n.nome;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-15",
              "level": "Projeto",
              "title": "APP",
              "prompt": "Crie a tabela app com a união das faixas de 50 m das nascentes e 30 m dos córregos. Calcule a área total em hectares.",
              "hint": "Use UNION ALL dos buffers e ST_Union; depois ST_Area e divida por 10000.",
              "solution": [
                "CREATE TABLE app AS",
                "SELECT ST_Union(faixa) AS geom",
                "FROM (",
                "  SELECT ST_Buffer(geom, 50) AS faixa FROM nascentes",
                "  UNION ALL",
                "  SELECT ST_Buffer(geom, 30) AS faixa FROM corregos",
                ") AS t;",
                "",
                "SELECT round((ST_Area(geom) / 10000)::numeric, 2) AS app_total_ha FROM app;"
              ]
            }
          },
          {
            "exercise": {
              "id": "bd-ex-16",
              "level": "Raster",
              "title": "NDVI",
              "prompt": "Calcule o NDVI de um pixel com NIR = 0,50 e vermelho = 0,10.",
              "hint": "NDVI = (NIR - Vermelho) / (NIR + Vermelho).",
              "solution": [
                "SELECT round(((0.50 - 0.10) / (0.50 + 0.10))::numeric, 2) AS ndvi;"
              ]
            }
          }
        ]
      },
      {
        "id": "cola",
        "title": "Guia rápido e checklist",
        "blocks": [
          {
            "dl": [
              [
                "Criar tabela",
                "CREATE TABLE t (id SERIAL PRIMARY KEY, ...);"
              ],
              [
                "Inserir",
                "INSERT INTO t (a, b) VALUES (1, 'x');"
              ],
              [
                "Alterar",
                "UPDATE t SET a = 2 WHERE id = 1;"
              ],
              [
                "Excluir",
                "DELETE FROM t WHERE id = 1;"
              ],
              [
                "Agrupar e filtrar grupos",
                "GROUP BY a HAVING COUNT(*) > 1"
              ],
              [
                "Desfazer / confirmar",
                "ROLLBACK; / COMMIT;"
              ]
            ]
          },
          {
            "dl": [
              [
                "Ativar o PostGIS",
                "CREATE EXTENSION postgis;"
              ],
              [
                "Declarar coluna",
                "geom GEOMETRY(Point, 31982)"
              ],
              [
                "Criar ponto",
                "ST_SetSRID(ST_MakePoint(x, y), 31982)"
              ],
              [
                "Reprojetar",
                "ST_Transform(geom, 31982)"
              ],
              [
                "Criar índice",
                "CREATE INDEX i ON t USING GIST (geom);"
              ],
              [
                "Testar distância",
                "ST_DWithin(a.geom, b.geom, 100)"
              ],
              [
                "Ponto em polígono",
                "ST_Contains(poligono, ponto)"
              ],
              [
                "Mais próximo",
                "ORDER BY a.geom <-> b.geom LIMIT 1"
              ]
            ]
          },
          {
            "p": "Checklist antes de confiar em um resultado:"
          },
          {
            "ul": [
              "As camadas estão no mesmo SRC?",
              "As medidas foram feitas em metros (ou com GEOGRAPHY)?",
              "As geometrias são válidas?",
              "Existe índice GiST nas colunas espaciais?",
              "O LEFT JOIN era necessário para manter os itens sem correspondência?",
              "O resultado foi conferido visualmente, por exemplo no QGIS?"
            ]
          },
          {
            "dl": [
              [
                "APP",
                "Área de Preservação Permanente."
              ],
              [
                "Bounding box",
                "menor retângulo que envolve uma geometria."
              ],
              [
                "Datum",
                "referência que posiciona o elipsoide em relação à Terra."
              ],
              [
                "EPSG / SRID",
                "código numérico de um sistema de referência."
              ],
              [
                "GiST",
                "tipo de índice usado para dados espaciais."
              ],
              [
                "KNN",
                "busca dos vizinhos mais próximos."
              ],
              [
                "Predicado",
                "função que responde verdadeiro ou falso."
              ],
              [
                "SRC",
                "sistema de referência de coordenadas."
              ],
              [
                "WKT / WKB",
                "geometria escrita em texto / em binário."
              ]
            ]
          },
          {
            "p": "Para aprofundar: documentação oficial do PostgreSQL (postgresql.org/docs), do PostGIS (postgis.net) e do QGIS (docs.qgis.org); dados reais no IBGE, INPE, MapBiomas e OpenStreetMap."
          }
        ]
      }
    ]
  },
  prog3: {
    intro: "Base: questionário de revisão do Sistema de Atendimento NIP — PHP, Adianti Framework e interfaces. Foco em entender o papel de cada classe, componente e validação.",
    sections: [
      {
        id: "php-oo",
        title: "PHP, orientação a objetos e Adianti",
        blocks: [
          { p: "Um framework reutiliza componentes e estruturas prontas, padroniza o código e reduz o tempo de desenvolvimento e manutenção. No sistema, o PHP executa a lógica no servidor, constrói formulários, processa dados e controla navegação e persistência." },
          { p: "Classe é uma estrutura que define atributos e métodos de um tipo de objeto, servindo de modelo para criar instâncias." },
          { code: ["class atendimento1 extends TPage", "{", "  private $form;", "  public function __construct()", "  {", "    parent::__construct();", "    // monta a página", "  }", "}"] },
          { dl: [["extends TPage", "a classe `atendimento1` herda de `TPage`, podendo usar seus recursos e comportamentos para construir uma página."], ["TPage", "representa uma página da aplicação Adianti e oferece recursos para organizar e apresentar seus componentes."], ["__construct()", "construtor executado automaticamente quando o objeto é instanciado; no projeto, inicializa os componentes da página."], ["parent::__construct()", "executa o construtor da classe pai, inicializando a estrutura herdada de TPage antes da configuração da página."], ["private $form", "atributo privado acessível diretamente apenas dentro da classe que o declara."], ["new", "cria uma instância de uma classe; `new TEntry(\"nomeUsuario\")` cria um campo de texto."]] }
        ]
      },
      {
        id: "componentes",
        title: "Componentes de interface do Adianti",
        blocks: [
          { dl: [["TEntry", "recebe informações textuais curtas, como nome, telefone ou e-mail (uma linha)."], ["TText", "permite textos com várias linhas, como observações."], ["TCombo", "apresenta uma lista de opções da qual o usuário seleciona um único valor."], ["TCheckGroup", "apresenta um grupo de caixas de seleção, permitindo marcar uma ou mais opções visíveis."], ["TMultiSearch", "permite pesquisar e selecionar múltiplos itens."], ["TDate e TTime", "facilitam a entrada de datas e horários, permitindo configurar formatos."], ["TArrowStep", "exibe visualmente a sequência de etapas do cadastro e indica o progresso do usuário."]] },
          { ul: ["`setCurrentKey()` define a chave da etapa atual, destacando-a no indicador de progresso.", "`addFields()` adiciona e organiza rótulos e campos dentro do formulário, estruturando linhas e colunas.", "`setSize('100%')` configura a largura do componente para ocupar 100% do espaço disponível no contêiner.", "`placeholder` exibe uma orientação temporária dentro do campo; não substitui o rótulo."] }
        ]
      },
      {
        id: "validacao",
        title: "Validação de dados e navegação",
        blocks: [
          { dl: [["setMask()", "define um formato de entrada ou apresentação, como `(99)99999-9999` para telefone. A máscara não garante sozinha a validade do dado."], ["setDatabaseMask()", "no TDate, define o formato usado na representação destinada ao banco, como `yyyy-mm-dd`; o `setMask()` define o formato visto pelo usuário, como `dd/mm/yyyy`."], ["TRequiredValidator", "verifica se um campo obrigatório foi preenchido, impedindo o avanço ou envio quando o valor está ausente."], ["TEmailValidator", "verifica se o valor tem formato de e-mail válido; não confirma a existência da conta."], ["AdiantiCoreApplication::loadPage()", "carrega uma página da aplicação, podendo indicar método e parâmetros; no projeto, navega entre as etapas."]] },
          { p: "Validação no cliente ocorre no navegador e oferece retorno rápido. Validação no servidor ocorre no backend e é indispensável, pois a validação do navegador pode ser contornada." }
        ]
      },
      {
        id: "sessoes",
        title: "Sessões e manipulação de dados",
        blocks: [
          { p: "Sessão é um mecanismo que mantém informações associadas ao usuário entre diferentes requisições ao servidor. O sistema usa `TSession` para preservar temporariamente os dados preenchidos durante a navegação entre as cinco etapas, permitindo recuperar e revisar as informações." },
          { dl: [["TSession::setValue()", "armazena um valor associado a uma chave."], ["TSession::getValue()", "recupera o valor associado à chave."], ["TSession::delValue()", "remove o valor associado à chave."], ["getData()", "recupera os valores dos campos do formulário."], ["setData()", "preenche os campos com os dados fornecidos, por exemplo os recuperados da sessão."]] }
        ]
      },
      {
        id: "uiux",
        title: "Análise do sistema e UI/UX",
        blocks: [
          { ul: ["O cadastro foi dividido em cinco etapas para organizar as informações em grupos lógicos, facilitar o preenchimento e a revisão e evitar que o usuário lide com todos os campos de uma vez.", "Interface Wizard conduz o usuário por uma sequência de etapas até a conclusão de uma tarefa, como o cadastro de atendimento.", "Usabilidade é a capacidade de permitir que os usuários realizem suas tarefas com eficácia, eficiência e satisfação, em determinado contexto de uso.", "Indicador de progresso mostra em qual etapa o usuário está, quais já percorreu e quais ainda faltam.", "Agrupar campos relacionados cria organização lógica, facilita localizar dados e ajuda a compreender o contexto de cada grupo.", "Componentes de seleção (como TCombo) padronizam valores conhecidos, reduzem erros de digitação e evitam inconsistências em consultas e relatórios.", "Cada componente atende a um tipo de informação ou interação; a escolha correta facilita o preenchimento e reduz erros.", "Campos obrigatórios devem ser identificados visualmente (por exemplo, asterisco), mas isso não substitui a validação no código.", "Padrão visual entre telas facilita o aprendizado, torna a navegação previsível e permite reconhecer componentes e funções.", "Botões “Anterior”, “Próximo” e “Concluir” devem ter nomes claros para o usuário entender a ação antes de clicar.", "Conhecer o público-alvo permite adequar a interface às necessidades, habilidades e dificuldades dos usuários."] }
        ]
      },
      {
        id: "cola",
        title: "Cola rápida",
        blocks: [
          { ul: ["Framework = reutilizar componentes, padronizar, reduzir tempo.", "PHP = lógica no servidor, formulários, dados, navegação e persistência.", "Classe = modelo com atributos e métodos; `new` instancia.", "`extends TPage` = herança; `parent::__construct()` = construtor do pai.", "TEntry = uma linha; TText = várias linhas; TCombo = uma escolha; TCheckGroup = várias; TMultiSearch = pesquisar vários.", "TDate/TTime = data e hora; TArrowStep = etapas; `setCurrentKey()` = etapa atual.", "`addFields()` organiza campos; `setSize('100%')` = largura total; `placeholder` = dica temporária.", "`setMask()` = formato de tela; `setDatabaseMask()` = formato do banco.", "TRequiredValidator = obrigatório; TEmailValidator = formato de e-mail.", "Cliente = rápido, contornável; servidor = indispensável.", "TSession = dados entre requisições; set/get/delValue = gravar/ler/remover.", "getData = ler campos; setData = preencher campos.", "5 etapas = grupos lógicos; Wizard = sequência guiada; progresso = orientação.", "UI/UX = eficácia, eficiência, satisfação; padrão visual e botões claros."] }
        ]
      }
    ]
  }
};
