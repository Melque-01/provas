const STUDY_DATA = {
  os: {
    intro: "Base: Tanenbaum & Bos, Sistemas Operacionais Modernos, cap. 4 (4.1.1 a 4.2.1). Leia uma vez e depois escreva os conceitos de memória.",
    sections: [
      {
        id: "por-que",
        title: "Por que sistemas de arquivos existem",
        blocks: [
          { p: "Um processo só guarda informação no próprio espaço de endereçamento, o que gera três problemas: capacidade limitada, perda da informação quando o processo termina e acesso por um único processo." },
          { ul: ["Capacidade: armazenar uma quantidade muito grande de informação.", "Persistência: a informação deve sobreviver ao término do processo.", "Compartilhamento: múltiplos processos devem acessá-la ao mesmo tempo."] },
          { p: "O disco é visto como uma sequência linear de blocos de tamanho fixo, com só duas operações: ler o bloco `k` e escrever no bloco `k`. O arquivo é a abstração que esconde isso — assim como o processo abstrai o processador e o espaço de endereçamento abstrai a memória." },
          { ul: ["Processo: programa em execução; cria e usa arquivos.", "Arquivo: unidade lógica de informação, persistente, compartilhável.", "Sistema de arquivos: a parte do SO que estrutura, nomeia, acessa, protege, implementa e gerencia os arquivos."] }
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
          { p: "Arquivos fortemente tipificados (TOPS-20): extensões obrigatórias e recompilação automática se o fonte fosse mais novo. Ajudam novatos, mas atrapalham usuários experientes quando o fluxo não foi previsto pelos projetistas." }
        ]
      },
      {
        id: "acesso",
        title: "Acesso aos arquivos",
        blocks: [
          { ul: ["Sequencial: lê todos os bytes/registros em ordem, do começo; não pula; pode rebobinar. Conveniente para fita magnética.", "Aleatório: lê em qualquer ordem ou acessa registros pela chave; surgiu com os discos; usa `seek`."] },
          { p: "Exemplo: banco de dados de reserva de voo acessa o registro desejado sem ler os registros de milhares de outros voos." }
        ]
      },
      {
        id: "atributos",
        title: "Atributos (metadados)",
        blocks: [
          { p: "Atributos são metadados: informações extras associadas ao arquivo, além do nome e dos dados. Os 4 primeiros (proteção, senha, criador, proprietário) dizem respeito à proteção." },
          { ul: ["Flag de arquivamento: o programa de backup zera o bit; o SO o recoloca sempre que o arquivo é modificado — assim o backup sabe o que salvar.", "Flag temporário: apaga o arquivo automaticamente quando o processo criador termina.", "Datas de criação, último acesso e última alteração: o `make` usa para decidir o que recompilar.", "Tamanho máximo: mainframes antigos exigiam informá-lo na criação, para reservar espaço."] }
        ]
      },
      {
        id: "operacoes",
        title: "Operações com arquivos",
        blocks: [
          { code: ["Create · Delete · Open · Close · Read · Write", "Append · Seek · Get attributes · Set attributes · Rename"] },
          { ul: ["`open` carrega atributos e a lista de endereços de disco para a memória, acelerando os acessos seguintes.", "`close` libera espaço da tabela interna e força a escrita do último bloco, mesmo não estando cheio.", "`write` no fim cresce o arquivo; no meio, sobrescreve os dados existentes (perdidos para sempre).", "`append` é uma forma restrita de `write`: só acrescenta no final.", "`seek` reposiciona o ponteiro do arquivo para acesso aleatório.", "`rename` nem sempre é estritamente necessária: copiar com outro nome e apagar o antigo também funciona."] }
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
          { p: "Vantagens: simplicidade e localizar rápido (só há um lugar para procurar). Era comum nos primeiros PCs de um usuário; o CDC 6600, primeiro supercomputador do mundo, também tinha um único diretório, mesmo com muitos usuários, para manter o software simples." }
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
    intro: "Base: Guia de Estudo — Conceitos de Segurança de Redes. Ordem: firewall → arquiteturas → detecção → iscas → NGFW → controle de acesso.",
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
          { p: "Erro comum: achar que o firewall protege de tudo. Ele controla por onde o tráfego passa; não garante que o conteúdo é inofensivo." }
        ]
      },
      {
        id: "proxy",
        title: "Servidor proxy",
        blocks: [
          { p: "Um intermediário: em vez de o computador falar direto com o site, ele pede ao proxy, e o proxy faz o pedido em nome dele." },
          { ul: ["Esconde os endereços internos (o site vê só o proxy).", "Filtra sites e conteúdos (bloquear categorias, verificar vírus).", "Registra quem acessou o quê (auditoria).", "Cache: guarda páginas já baixadas para acelerar."] },
          { ul: ["HTTPS é criptografado: sem interceptação de TLS, o proxy não vê o conteúdo.", "Pode virar gargalo ou ponto único de falha.", "Quem não usa o proxy (aplicação fora da configuração) pode escapar do controle."] }
        ]
      },
      {
        id: "arquiteturas",
        title: "Arquiteturas de firewall",
        blocks: [
          { dl: [["Dual Homed Host", "um servidor com duas placas de rede, encaminhamento desligado; a comunicação só atravessa por um serviço/proxy no host. Fraqueza: é uma única máquina protegendo tudo."], ["Screened Host", "roteador de filtragem voltado para a internet + Bastion Host (máquina fortificada) dentro da rede interna. Duas camadas, mas se o bastion for comprometido, o atacante já está lá dentro."], ["Screened Subnet / DMZ", "sub-rede intermediária entre dois filtros (externo e interno); os servidores públicos (site, e-mail, DNS) ficam na DMZ. Se um servidor público for invadido, o atacante ainda enfrenta o filtro interno."]] },
          { p: "Regra mental para a prova: pergunta com servidor público + dados privados → Screened Subnet; o público vai na DMZ, o privado fica dentro." }
        ]
      },
      {
        id: "segmentacao",
        title: "Segmentação de redes",
        blocks: [
          { p: "Segmentar é dividir a rede em partes que não se enxergam livremente, para limitar o estrago de um incidente e aplicar regras diferentes a cada grupo." },
          { ul: ["Sub-redes diferentes (faixas de IP separadas).", "VLANs: redes lógicas dentro dos mesmos switches.", "Firewall com várias interfaces (zonas) e regras entre zonas."] },
          { p: "Ter um só provedor de internet não impede separar setores: a separação acontece dentro da rede da empresa; todos podem compartilhar o mesmo link. Exemplo: visitantes → só internet; administrativo → recursos internos e internet; servidores públicos → DMZ." }
        ]
      },
      {
        id: "ids-ips",
        title: "IDS e IPS",
        blocks: [
          { ul: ["IDS (Detecção): vê e avisa. Costuma ser passivo: recebe uma cópia do tráfego.", "IPS (Prevenção): vê e age; fica em linha (inline) e consegue descartar pacotes, encerrar conexões e bloquear origens. Contrapartida: falso positivo bloqueia tráfego legítimo e pode atrasar."] },
          { ul: ["Falso positivo: alarme para algo que não era ataque.", "Falso negativo: ataque real que passou sem ser detectado (o mais perigoso)."] },
          { dl: [["Assinaturas", "\"isto se parece com um ataque que já conheço?\" — preciso para ataques conhecidos, mas não pega zero-day."], ["Anomalias", "\"isto foge do comportamento normal?\" — pode pegar ataques inéditos, mas gera mais falsos positivos."], ["Diretivas", "\"isto viola uma regra da empresa?\" — reflete a política; só detecta o que está escrito."]] },
          { ul: ["HIDS/HIPS (host): enxergam arquivos, processos, logs e integridade do sistema.", "NIDS/NIPS (rede): enxergam os pacotes que passam. Ação local (pendrive, acesso físico, processo interno) não gera tráfego, então só o HIDS percebe; tráfego criptografado esconde o conteúdo da rede."] }
        ]
      },
      {
        id: "honeypot",
        title: "Honeypot e Honeynet",
        blocks: [
          { p: "Honeypot é um sistema-isca, sem valor real, isolado e monitorado. Como ninguém legítimo precisa usá-lo, qualquer acesso é suspeito." },
          { ul: ["Para quê: observar técnicas, ferramentas e origem dos atacantes; detectar cedo; distrair dos sistemas reais; gerar informação para melhorar defesas.", "Risco: mal isolado, vira trampolim para o atacante.", "Baixa interatividade: simula alguns serviços; mais seguro, mostra menos. Alta interatividade: sistema real completo; mostra mais, é mais arriscado.", "Honeynet: rede inteira de honeypots; mostra movimentação lateral, varreduras e a cadeia completa do ataque."] }
        ]
      },
      {
        id: "ngfw",
        title: "NGFW, DPI e UTM",
        blocks: [
          { p: "Problema do firewall básico: hoje quase tudo usa a porta 443 (HTTPS) — sites, videochamada, nuvem e malware. Para ele, tudo parece igual." },
          { ul: ["NGFW: entende qual aplicação e qual usuário estão por trás do tráfego (mesmo na mesma porta), tem IPS integrado e usa DPI.", "DPI (Deep Packet Inspection): analisa o conteúdo (payload) do pacote, além do cabeçalho; permite reconhecer aplicações, malware e vazamento de dados.", "HTTPS: conteúdo criptografado por TLS; para inspecionar, é preciso descriptografar (inspeção TLS com certificado da empresa). Custa processamento, tem implicações de privacidade e falha com certificate pinning.", "IPS integrado bloqueia mesmo com a porta liberada: porta aberta não significa conteúdo seguro.", "UTM: equipamento que junta várias funções (firewall, antivírus, antispam, filtro web, VPN, IPS) para simplificar a gestão; comum em empresas menores."] },
          { p: "NGFW e UTM não são opostos: UTM é a ideia de consolidar funções; NGFW, de firewall mais inteligente. São eixos diferentes; a diferença é, em boa parte, comercial." }
        ]
      },
      {
        id: "nac",
        title: "NAC, 802.1X, RADIUS e NAP",
        blocks: [
          { p: "NAC (Network Access Control) controla quem e o que pode se conectar à rede e com qual nível de acesso, seguindo políticas." },
          { dl: [["Autenticar", "provar quem você é (usuário e senha, certificado, MFA)."], ["Conformidade (postura)", "verificar como está o dispositivo: antivírus ativo? sistema atualizado? firewall local ligado? Um usuário legítimo pode estar com um notebook infectado."]] },
          { dl: [["Servidor de políticas", "guarda as regras e decide o que fazer com cada conexão."], ["Servidor de autenticação", "RADIUS ligado ao AD/LDAP; confirma a identidade."], ["Switches / pontos de acesso", "aplicam a decisão: liberam, bloqueiam ou isolam."]] },
          { p: "802.1X define três papéis: suplicante (dispositivo do usuário), autenticador (AP ou switch) e servidor de autenticação (RADIUS). No Wi-Fi corporativo: o AP só aceita tráfego de autenticação, repassa as credenciais ao RADIUS, que valida (por exemplo, no Active Directory) e responde; o AP libera ou mantém bloqueado." },
          { p: "Dispositivo não conforme vai para quarentena ou VLAN de remediação, onde só alcança o que precisa para se corrigir; depois de corrigido, é reavaliado e liberado. NAP (Network Access Protection) era a tecnologia da Microsoft com essa ideia: checar a \"saúde\" do computador e restringir quem não estivesse em conformidade. Foi descontinuada, mas o conceito continua nos NACs atuais." }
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
    intro: "Base: Fundamentos de Geoprocessamento com PostgreSQL e PostGIS. Leia a teoria uma vez e escreva os códigos de memória (seções 3 a 9).",
    sections: [
      {
        id: "teoria",
        title: "Teoria essencial",
        blocks: [
          { p: "Geoprocessamento: conjunto de conceitos, técnicas e ferramentas para coletar, armazenar, processar, analisar e representar dados associados a uma posição na Terra. O SIG (GIS) é o sistema que operacionaliza (QGIS, ArcGIS, PostGIS). Cartografia é a ciência/arte de representar a Terra em mapas." },
          { p: "Todo dado geográfico tem duas componentes: espacial (onde? coordenadas e geometria) e descritiva (o quê? atributos)." },
          { ul: ["5 perguntas de um SIG: localização, condição, tendência, padrão, modelagem.", "5 componentes: dados, software, hardware, métodos, pessoas (o mais importante).", "Histórico: 1854 John Snow (cólera em Londres) · anos 1960 Roger Tomlinson (CGIS, primeiro SIG, \"pai do SIG\") · 1969 Esri (ArcGIS) · anos 2000 software livre e web (QGIS, PostGIS)."] },
          { dl: [["Vetorial", "unidade ponto/linha/polígono; melhor para feições discretas e limites precisos; atributos ricos em tabela; precisão vem da escala. Ex.: lotes, ruas, rios."], ["Matricial (raster)", "unidade célula (pixel); melhor para fenômenos contínuos e superfícies; um valor por célula (por banda); precisão vem da resolução. Ex.: imagens de satélite, MDE."]] },
          { p: "Topologia: conectividade, adjacência e continência; evita sobreposições e vazios (slivers)." }
        ]
      },
      {
        id: "datum-utm",
        title: "Datum, coordenadas, UTM e EPSG",
        blocks: [
          { ul: ["Datum: SIRGAS 2000 (oficial no Brasil desde 2005) · WGS84 (GPS e web; na prática equivale ao SIRGAS 2000, diferença < 1 m) · SAD69 e Córrego Alegre (antigos, diferenças de dezenas de metros).", "Coordenadas geográficas: latitude e longitude em graus; no Brasil, em geral ambas negativas. Servem para localizar, não para medir.", "UTM: 60 fusos de 6°; conforme; em metros. Falso Leste 500.000 m; falso Norte 10.000.000 m no Hemisfério Sul. Brasil: fusos 18 a 25 (22, 23 e 24 cobrem a maior parte). Fator de escala 0,9996 no meridiano central."] },
          { dl: [["4326", "WGS 84 (graus)"], ["4674", "SIRGAS 2000 (graus)"], ["4618", "SAD69 (graus)"], ["31982 / 31983 / 31984", "SIRGAS 2000 / UTM 22S, 23S e 24S (metros)"], ["3857", "Pseudo-Mercator (mapas web)"]] },
          { p: "3 regras: (1) todo dado precisa de SRC definido e correto; (2) para cruzar camadas, use o mesmo SRC (se diferir, reprojete com `ST_Transform`); (3) para medir, use sistema projetado em metros — área ou distância em graus não tem sentido físico." },
          { note: "Armadilha clássica: definir o SRC não move os dados, só informa como interpretá-los. Reprojetar recalcula as coordenadas." }
        ]
      },
      {
        id: "fontes",
        title: "Fontes, formatos e GDAL/OGR",
        blocks: [
          { ul: ["Fontes gratuitas: IBGE (limites e censo), INPE e MapBiomas (ambiente, uso do solo), Copernicus e USGS (imagens), OpenStreetMap.", "Vetoriais: Shapefile (legado), GeoPackage (moderno, arquivo único), GeoJSON e KML (web), DXF (CAD).", "Raster: GeoTIFF (padrão), COG (GeoTIFF otimizado para nuvem).", "GDAL/OGR: `ogr2ogr` converte e reprojeta; `gdalinfo` inspeciona rasters."] },
          { p: "Famílias da análise espacial: consultas (por atributo e espaciais, com relações topológicas) · proximidade (buffer, distância, vizinho mais próximo) · sobreposição/overlay (interseção, união, diferença, recorte) · álgebra de mapas (raster, célula a célula) · redes (caminho mais curto, áreas de serviço) · estatística espacial." }
        ]
      },
      {
        id: "sql",
        title: "PostgreSQL e SQL",
        blocks: [
          { p: "Por que banco relacional (e não planilha): resolve redundância, concorrência, integridade, segurança/permissões e escala. Tabelas ligadas por chaves primárias e estrangeiras; normalização evita repetição." },
          { p: "ACID: Atomicidade (tudo ou nada) · Consistência (regras sempre respeitadas) · Isolamento (transações não se atropelam) · Durabilidade (o confirmado é permanente)." },
          { code: ["CREATE TABLE municipios (", "  id        SERIAL PRIMARY KEY,", "  cod_ibge  INTEGER      NOT NULL UNIQUE,", "  nome      VARCHAR(120) NOT NULL,", "  uf        CHAR(2)      NOT NULL,", "  populacao INTEGER CHECK (populacao >= 0)", ");"] },
          { p: "Restrições: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES` (chave estrangeira), `DEFAULT`." },
          { code: ["SELECT m.nome, COUNT(u.id) AS qtd_unidades", "FROM municipios AS m", "LEFT JOIN unidades_saude AS u ON u.municipio_id = m.id", "GROUP BY m.nome", "ORDER BY qtd_unidades DESC;"] },
          { ul: ["Cláusulas: `WHERE`, `GROUP BY` / `HAVING`, `ORDER BY`, `LIMIT`; agregações `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`; JOIN e subconsultas.", "`LEFT JOIN` mantém as linhas da esquerda sem correspondência (contagem zero).", "`UPDATE` e `DELETE` exigem `WHERE` cuidadoso.", "Transações: `BEGIN; ... COMMIT;` (ou `ROLLBACK;` para desfazer tudo)."] },
          { p: "Administração: views (consultas salvas; materializadas guardam o resultado) · índices B-tree e GiST (espacial), `EXPLAIN` mostra se são usados · funções e triggers em SQL/PLpgSQL · JSONB e arranjos · MVCC para concorrência · roles com `GRANT`/`REVOKE` pelo menor privilégio · autenticação no `pg_hba.conf` · backup `pg_dump`/`pg_restore` e PITR · manutenção `VACUUM`, `ANALYZE`, `postgresql.conf`, `pg_stat_statements`." },
          { p: "psql: `\\l` lista bancos, `\\c` conecta, `\\dt` lista tabelas, `\\d` descreve, `\\q` sai. Porta 5432. Hierarquia: cluster → banco → schema → tabela." }
        ]
      },
      {
        id: "postgis",
        title: "PostGIS: o que adiciona",
        blocks: [
          { ul: ["Tipos espaciais: `GEOMETRY` e `GEOGRAPHY` (além de raster e topologia).", "Funções `ST_*`: centenas, medem, relacionam, transformam e processam.", "Índices espaciais: integração com GiST.", "Segue padrões OGC (Simple Features for SQL) e ISO SQL/MM.", "Tabela `spatial_ref_sys` guarda os SRC por SRID (na prática, o código EPSG).", "Em cada banco que usar recursos espaciais: `CREATE EXTENSION postgis;` e `SELECT PostGIS_Full_Version();`"] },
          { p: "WKT (texto) e WKB (binário interno): `POINT(-49.90 -6.07)`, `LINESTRING(...)`, `POLYGON(...)`. Tipos: `POINT`, `LINESTRING`, `POLYGON`, versões `MULTI*` e `GEOMETRYCOLLECTION`. Padronize em `MULTI*` ao importar." },
          { note: "No WKT vem primeiro a longitude (X), depois a latitude (Y). Polígonos usam parênteses duplos e fecham no primeiro ponto." },
          { dl: [["GEOMETRY", "plano cartesiano; unidades do SRC; rápido, muitas funções; ideal em SRC projetado (UTM) e áreas limitadas."], ["GEOGRAPHY", "superfície curva da Terra (elipsoide); unidades em metros, mesmo com coordenadas em graus; mais lento, menos funções; ideal para longas distâncias."]] },
          { code: ["CREATE TABLE escolas (", "  id   SERIAL PRIMARY KEY,", "  nome VARCHAR(150) NOT NULL,", "  geom GEOMETRY(Point, 4326)", ");", "", "INSERT INTO escolas (nome, geom) VALUES", "  ('EM Cidade Nova',", "   ST_SetSRID(ST_MakePoint(-49.9028, -6.0675), 4326));"] },
          { p: "`GEOMETRY(Point, 4326)` restringe tipo e SRID: o banco protege a integridade espacial. `ST_MakePoint(x, y)` + `ST_SetSRID(..., srid)` é a forma mais eficiente de criar pontos. `ST_AsText`, `ST_X`, `ST_Y` leem a geometria de forma legível. `geometry_columns` é a view que cataloga as colunas espaciais (o QGIS consulta)." },
          { dl: [["ST_SetSRID(geom, srid)", "apenas rotula, sem mover coordenadas. Usar quando o dado veio sem SRC (`ST_SRID = 0`) e você sabe qual é."], ["ST_Transform(geom, srid)", "recalcula as coordenadas de um SRC para outro. Usar para reprojetar, ex.: para UTM antes de medir."]] },
          { code: ["SELECT nome,", "       ST_Area(ST_Transform(geom, 31982))           AS area_m2,", "       ST_Area(ST_Transform(geom, 31982)) / 10000.0 AS area_ha", "FROM bairros;"] }
        ]
      },
      {
        id: "funcoes",
        title: "Catálogo das funções ST_*",
        blocks: [
          { dl: [["Medir", "`ST_Area`, `ST_Length`, `ST_Perimeter`, `ST_Distance`"], ["Relacionar (predicados)", "`ST_Intersects`, `ST_Contains`, `ST_Within`, `ST_Touches`, `ST_DWithin`"], ["Processar", "`ST_Buffer`, `ST_Intersection`, `ST_Union`, `ST_Difference`, `ST_Centroid`"], ["Construir", "`ST_MakePoint`, `ST_GeomFromText`, `ST_SetSRID`"], ["Exportar", "`ST_AsText`, `ST_AsGeoJSON`, `ST_X`, `ST_Y`"], ["Reprojetar", "`ST_Transform`"], ["Validar", "`ST_IsValid`, `ST_IsValidReason`, `ST_MakeValid`"]] },
          { p: "Padrão de ouro: um predicado rápido no JOIN (usa o índice) combinado com uma função de processamento para calcular o resultado. Medições sempre em SRC métrico." },
          { p: "Predicados: `ST_Contains(A, B)` — A contém B inteiro. `ST_Within(A, B)` — A está dentro de B (inverso). `ST_Intersects` — tocam ou se sobrepõem de qualquer forma. `ST_Touches` — só se tocam na borda. `ST_DWithin(A, B, d)` — distância menor ou igual a d." }
        ]
      },
      {
        id: "indices",
        title: "Índices espaciais e desempenho",
        blocks: [
          { p: "O índice funciona em 2 etapas: (1) filtro — compara os retângulos envolventes (bounding box) e descarta quase tudo de forma barata; (2) refinamento — o teste geométrico exato roda só nos poucos candidatos. Princípio: filtrar barato, processar caro." },
          { code: ["CREATE INDEX idx_lotes_geom ON lotes USING GIST (geom);", "VACUUM ANALYZE lotes;", "EXPLAIN ANALYZE SELECT ...;  -- procure \"Index Scan\""] },
          { p: "Dica: prefira `ST_DWithin(a, b, d)` a `ST_Distance(a, b) < d`, pois só a primeira usa o índice. Cuidado com `ST_Transform` sobre a coluna indexada (o índice deixa de ser usado, a não ser que o índice seja sobre a expressão transformada)." },
          { p: "GiST: filtro de alta precisão por linha, índice grande, construção cara, ótimo em escritas frequentes, suporta vizinho mais próximo (`<->`). BRIN: aproximado por bloco, índice minúsculo, custo muito baixo, exige ordem espacial no disco. Regra prática: comece com GiST; BRIN só para tabelas gigantescas, quase estáticas e fisicamente ordenadas por proximidade." },
          { p: "Em grande escala: particionar por território ou tempo, simplificar por escala (`ST_AsMVT` para tiles), materializar resultados, ajustar `work_mem` e paralelismo." }
        ]
      },
      {
        id: "casos",
        title: "Os 9 casos de análise espacial em SQL",
        blocks: [
          { p: "1) Contagem por região (hospitais por bairro):" },
          { code: ["SELECT b.nome AS bairro, COUNT(h.id) AS qtd_hospitais", "FROM bairros b", "LEFT JOIN hospitais h ON ST_Contains(b.geom, h.geom)", "GROUP BY b.nome", "ORDER BY qtd_hospitais DESC;"] },
          { p: "2) Vizinho mais próximo (KNN):" },
          { code: ["SELECT e.nome, h.nome,", "       ST_Distance(ST_Transform(e.geom, 31982),", "                   ST_Transform(h.geom, 31982)) AS dist_m", "FROM escolas e", "CROSS JOIN LATERAL (", "  SELECT h.* FROM hospitais h", "  ORDER BY e.geom <-> h.geom LIMIT 1", ") AS h;"] },
          { p: "`<->` ordena por distância usando o índice; o `LATERAL` repete a busca para cada escola." },
          { p: "3) Faixa de influência (lotes a até 100 m de rios):" },
          { code: ["SELECT DISTINCT l.id FROM lotes l JOIN rios r", "  ON ST_DWithin(ST_Transform(l.geom, 31982),", "                ST_Transform(r.geom, 31982), 100);"] },
          { p: "4) Área de conflito (lotes sobre APP):" },
          { code: ["SELECT l.id, ST_Area(ST_Intersection(", "         ST_Transform(l.geom, 31982), a.geom)) AS area_m2", "FROM lotes l JOIN app a", "  ON ST_Intersects(ST_Transform(l.geom, 31982), a.geom);"] },
          { p: "5) Dissolução (`ST_Union` como agregação):" },
          { code: ["SELECT uf, ST_Union(geom) AS geom", "FROM municipios GROUP BY uf;"] },
          { p: "6) Recorte por limite:" },
          { code: ["SELECT ST_Intersection(u.geom, m.geom) AS geom", "FROM uso_solo u JOIN municipios m", "  ON ST_Intersects(u.geom, m.geom)", "WHERE m.nome = 'Parauapebas';"] },
          { p: "7) Ponto em polígono:" },
          { code: ["SELECT b.nome FROM bairros b", "WHERE ST_Contains(b.geom,", "      ST_SetSRID(ST_MakePoint(-49.90, -6.07), 4326));"] },
          { p: "8) Densidade (escolas por km² em cada bairro):" },
          { code: ["SELECT b.nome, COUNT(e.id) /", "       (ST_Area(ST_Transform(b.geom, 31982)) / 1e6) AS escolas_km2", "FROM bairros b LEFT JOIN escolas e", "  ON ST_Contains(b.geom, e.geom)", "GROUP BY b.id, b.nome, b.geom;"] },
          { p: "9) Multicritério (município menos faixa de 100 m dos rios):" },
          { code: ["WITH restricao AS (", "  SELECT ST_Union(ST_Buffer(geom, 100)) AS geom FROM rios", ")", "SELECT ST_Difference(m.geom, r.geom) AS geom_apta", "FROM municipios m, restricao r", "WHERE m.nome = 'Parauapebas';"] }
        ]
      },
      {
        id: "raster",
        title: "Raster no PostGIS",
        blocks: [
          { dl: [["ST_Value", "valor da célula num ponto"], ["ST_SummaryStats", "mínimo, máximo, média, desvio"], ["ST_Clip", "recorta o raster por uma geometria"], ["ST_MapAlgebra", "álgebra de mapas célula a célula"], ["ST_Reclass", "reclassifica valores em faixas"]] },
          { p: "NDVI médio de cada talhão (estatística zonal):" },
          { code: ["SELECT t.id,", "  (ST_SummaryStats(ST_Clip(r.rast, t.geom))).mean AS ndvi_medio", "FROM talhoes t JOIN ndvi_raster r", "  ON ST_Intersects(r.rast, t.geom);"] },
          { p: "MDE (Modelo Digital de Elevação): raster em que cada célula guarda a altitude. No banco, raster e vetor se cruzam em SQL; em arquivo (out-db, COG), o banco não incha com terabytes de imagens." }
        ]
      },
      {
        id: "integrador",
        title: "Projeto integrador (do dado à decisão)",
        blocks: [
          { p: "Pergunta: quais áreas urbanas têm população significativa e estão a mais de 1 km de qualquer unidade básica de saúde?" },
          { p: "5 etapas: aquisição (IBGE, Censo, CSV de GNSS, Sentinel-2) → carga (`ogr2ogr`, `\\copy` + `ST_MakePoint`, GiST, `VACUUM ANALYZE`) → validação (`ST_MakeValid`, vínculo da população por JOIN de atributo) → análise (buffer 1 km, diferença, interseção, NDVI) → publicação (QGIS, GeoServer, lista priorizada)." },
          { code: ["CREATE TABLE atendido AS SELECT", "  ST_Union(ST_Buffer(ST_Transform(geom, 31983), 1000)) AS geom", "FROM unidades;"] },
          { p: "Carga de dados (padrões):" },
          { code: ["ogr2ogr -f PostgreSQL PG:\"dbname=meubanco user=postgres\"", "        bairros.shp -nln bairros", "        -nlt PROMOTE_TO_MULTI -t_srs EPSG:4674"] },
          { code: ["\\copy unidades (nome, lon, lat) FROM 'unidades.csv' CSV HEADER", "", "UPDATE unidades SET geom =", "  ST_SetSRID(ST_MakePoint(lon, lat), 4326);", "", "CREATE INDEX idx_unidades_geom ON unidades USING GIST (geom);", "VACUUM ANALYZE unidades;"] }
        ]
      },
      {
        id: "projecoes",
        title: "Projeções e sensoriamento remoto",
        blocks: [
          { dl: [["Mapa de fundo na web", "Web Mercator (3857) — conforme, só exibição"], ["Medir área/distância local", "UTM (fuso correto) — conforme, métrica local"], ["Medir áreas em extensão nacional", "Albers Equivalente"], ["Forma de país/estado largo", "Lambert Cônica Conforme"], ["Navegação com rumo constante", "Mercator"], ["Regiões polares", "Azimutal (polar)"]] },
          { note: "Escolher projeção errada gera conclusão falsa: a Groênlandia parece do tamanho da África em Mercator, mas é cerca de 14 vezes menor." },
          { dl: [["Espacial", "tamanho do pixel no terreno. Sentinel-2: 10 m; Landsat 8/9: 30 m; comerciais: < 1 m"], ["Espectral", "número e largura das bandas. Vermelho e infravermelho próximo viabilizam o NDVI"], ["Temporal", "frequência de revisita. Sentinel-2: ~5 dias; Landsat: 16 dias"], ["Radiométrica", "níveis de brilho, em bits. 8 bits = 256 níveis; 12 bits = 4.096 níveis"]] },
          { p: "Índices espectrais: NDVI = (NIR − Vermelho) / (NIR + Vermelho) — vegetação, de −1 a +1, acima de 0,6 vegetação densa. NDWI = (Verde − NIR) / (Verde + NIR) — corpos d'água, reservatórios, enchentes. SAVI = (NIR − Vermelho) / (NIR + Vermelho + L) × (1 + L) — solo exposto, com L = 0,5 como o mais usado." },
          { p: "Plataformas em nuvem: Google Earth Engine (catálogo massivo, JavaScript ou Python) e Sentinel Hub (requisita área, período e índice por API)." },
          { p: "SIG corporativo (4 gerações): Desktop → Corporativo (banco central multiusuário, fonte da verdade) → Web e serviços (WMS, WFS, APIs) → Nuvem. Arquitetura em camadas: Aquisição (GNSS, drones, satélite, GDAL/OGR) → Armazenamento e análise (PostGIS no centro, pgRouting) → Publicação (GeoServer, MapServer: WMS, WFS, tiles) → Consumo (QGIS, Leaflet, OpenLayers)." }
        ]
      },
      {
        id: "erros",
        title: "Erros clássicos",
        blocks: [
          { ul: ["Medir em graus: `ST_Area`/`ST_Distance` em geometria 4326 dá graus; reprojete com `ST_Transform` para UTM ou use `::geography`.", "Misturar SRIDs no mesmo JOIN: erro (\"mixed SRID\") ou resultado errado; alinhe com `ST_Transform`.", "Confundir `ST_SetSRID` com `ST_Transform`: um rotula, o outro move as coordenadas.", "Inverter lon/lat no `ST_MakePoint(lon, lat)`: X é a longitude.", "Polígono WKT sem parênteses duplos ou sem fechar no primeiro ponto.", "`ST_Distance(a,b) < d` em vez de `ST_DWithin`: perde o índice.", "`INNER JOIN` onde precisava de `LEFT JOIN`: bairros sem hospital somem da contagem.", "`UPDATE`/`DELETE` sem `WHERE`.", "Esquecer `GROUP BY` ao usar `COUNT`/`SUM` com outras colunas.", "Esquecer o índice GiST e o `VACUUM ANALYZE` depois de carregar dados.", "Esquecer `CREATE EXTENSION postgis` no banco novo."] }
        ]
      },
      {
        id: "praticar",
        title: "Praticar SQL/PostGIS (do zero)",
        blocks: [
          { p: "Se você nunca escreveu SQL, comece pela ordem de leitura: `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT`. O banco executa primeiro `FROM`, depois `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY` e `LIMIT`." },
          { note: "Para testar: abra o psql ou pgAdmin, crie um banco e rode o script de preparação abaixo. No psql: `psql -U postgres -d seu_banco -f setup.sql`." },
          { p: "Script de preparação (rode uma vez):" },
          { code: ["CREATE EXTENSION postgis;", "", "CREATE TABLE municipios (", "  id SERIAL PRIMARY KEY,", "  nome TEXT NOT NULL,", "  uf CHAR(2) NOT NULL,", "  populacao INTEGER", ");", "", "CREATE TABLE escolas (", "  id SERIAL PRIMARY KEY,", "  nome TEXT NOT NULL,", "  municipio_id INTEGER REFERENCES municipios(id),", "  geom GEOMETRY(Point, 4326)", ");", "", "CREATE TABLE bairros (", "  id SERIAL PRIMARY KEY,", "  nome TEXT NOT NULL,", "  geom GEOMETRY(Polygon, 4326)", ");", "", "CREATE TABLE hospitais (", "  id SERIAL PRIMARY KEY,", "  nome TEXT NOT NULL,", "  geom GEOMETRY(Point, 4326)", ");", "", "INSERT INTO municipios (nome, uf, populacao) VALUES", "('Parauapebas', 'PA', 267836),", "('Marabá', 'PA', 283542),", "('Belém', 'PA', 1506420);", "", "INSERT INTO escolas (nome, municipio_id, geom) VALUES", "('EM Cidade Nova', 1, ST_SetSRID(ST_MakePoint(-49.9028, -6.0675), 4326)),", "('EM Centro', 1, ST_SetSRID(ST_MakePoint(-49.8900, -6.0700), 4326));"] },
          { p: "Colinha de sintaxe:" },
          { ul: ["`SELECT colunas FROM tabela;` — ler.", "`SELECT ... WHERE condição;` — filtrar.", "`SELECT ... ORDER BY coluna DESC LIMIT n;` — ordenar e limitar.", "`SELECT coluna, COUNT(*) FROM tabela GROUP BY coluna;` — agrupar e contar.", "`SELECT ... FROM a JOIN b ON a.id = b.a_id;` — juntar tabelas.", "`INSERT INTO tabela (colunas) VALUES (valores);` — inserir.", "`UPDATE tabela SET coluna = valor WHERE condição;` — atualizar.", "`DELETE FROM tabela WHERE condição;` — apagar.", "PostGIS: `ST_SetSRID(ST_MakePoint(lon, lat), srid)`, `ST_Transform(geom, srid)`, `ST_Area`, `ST_Distance`, `ST_DWithin`, `ST_Contains`."] },
          { practiceMeta: true },
          { exercise: { id: "sql-01", level: "Fundamentos", title: "Listar tudo", prompt: "Liste todas as colunas e todas as linhas da tabela `municipios`.", hint: "O asterisco `*` significa todas as colunas.", solution: ["SELECT * FROM municipios;"] } },
          { exercise: { id: "sql-02", level: "Fundamentos", title: "Escolher colunas", prompt: "Mostre apenas o nome e a população dos municípios.", hint: "Separe as colunas por vírgula depois do `SELECT`.", solution: ["SELECT nome, populacao FROM municipios;"] } },
          { exercise: { id: "sql-03", level: "Fundamentos", title: "Filtrar linhas", prompt: "Mostre apenas os municípios do Pará (`uf = 'PA'`).", hint: "Use `WHERE uf = 'PA'`. Texto vai entre aspas simples.", solution: ["SELECT * FROM municipios WHERE uf = 'PA';"] } },
          { exercise: { id: "sql-04", level: "Fundamentos", title: "Ordenar e limitar", prompt: "Mostre os 3 municípios mais populosos, do maior para o menor.", hint: "`ORDER BY populacao DESC` e `LIMIT 3`.", solution: ["SELECT nome, populacao", "FROM municipios", "ORDER BY populacao DESC", "LIMIT 3;"] } },
          { exercise: { id: "sql-05", level: "Agregação", title: "Contar linhas", prompt: "Conte quantas escolas existem na tabela `escolas`.", hint: "Use `COUNT(*)` e dê um apelido com `AS`.", solution: ["SELECT COUNT(*) AS total_escolas FROM escolas;"] } },
          { exercise: { id: "sql-06", level: "Agregação", title: "Contar por grupo", prompt: "Conte quantas escolas cada município tem. Mostre o nome do município e a quantidade.", hint: "Junte as tabelas por `municipio_id`, use `COUNT(e.id)` e `GROUP BY m.nome`.", solution: ["SELECT m.nome, COUNT(e.id) AS qtd_escolas", "FROM municipios m", "JOIN escolas e ON e.municipio_id = m.id", "GROUP BY m.nome", "ORDER BY qtd_escolas DESC;"] } },
          { exercise: { id: "sql-07", level: "Agregação", title: "Incluir zero", prompt: "Repita a contagem por município, mas inclua municípios que não têm nenhuma escola (quantidade zero).", hint: "Troque `JOIN` por `LEFT JOIN`.", solution: ["SELECT m.nome, COUNT(e.id) AS qtd_escolas", "FROM municipios m", "LEFT JOIN escolas e ON e.municipio_id = m.id", "GROUP BY m.nome", "ORDER BY qtd_escolas DESC;"] } },
          { exercise: { id: "sql-08", level: "Escrita", title: "Inserir", prompt: "Insira o município 'Canaã dos Carajás', UF 'PA', população 38000.", hint: "`INSERT INTO tabela (colunas) VALUES (valores);`", solution: ["INSERT INTO municipios (nome, uf, populacao)", "VALUES ('Canaã dos Carajás', 'PA', 38000);"] } },
          { exercise: { id: "sql-09", level: "Escrita", title: "Atualizar", prompt: "Atualize a população do município de `id = 1` para 270000.", hint: "`UPDATE ... SET ... WHERE ...` — não esqueça o `WHERE`.", solution: ["UPDATE municipios", "SET populacao = 270000", "WHERE id = 1;"] } },
          { exercise: { id: "sql-10", level: "Escrita", title: "Apagar", prompt: "Apague o município de `id = 10`, se existir.", hint: "`DELETE FROM ... WHERE ...` — sem `WHERE`, apaga tudo.", solution: ["DELETE FROM municipios WHERE id = 10;"] } },
          { exercise: { id: "sql-11", level: "PostGIS", title: "Ativar o PostGIS", prompt: "Ative a extensão PostGIS no banco atual.", hint: "É `CREATE EXTENSION postgis;` (uma vez por banco).", solution: ["CREATE EXTENSION postgis;"] } },
          { exercise: { id: "sql-12", level: "PostGIS", title: "Tabela espacial", prompt: "Crie a tabela `postos` com `id`, `nome` e `geom` (ponto em SIRGAS 2000, EPSG 4674). Depois crie um índice espacial GiST.", hint: "Use `GEOMETRY(Point, 4674)` e `CREATE INDEX ... USING GIST (geom)`.", solution: ["CREATE TABLE postos (", "  id SERIAL PRIMARY KEY,", "  nome VARCHAR(100) NOT NULL,", "  geom GEOMETRY(Point, 4674)", ");", "", "CREATE INDEX idx_postos_geom ON postos USING GIST (geom);"] } },
          { exercise: { id: "sql-13", level: "PostGIS", title: "Inserir ponto", prompt: "Insira o 'Posto Centro' na longitude -49.90 e latitude -6.07, com SRID 4674.", hint: "Use `ST_SetSRID(ST_MakePoint(lon, lat), 4674)`.", solution: ["INSERT INTO postos (nome, geom)", "VALUES ('Posto Centro',", "  ST_SetSRID(ST_MakePoint(-49.90, -6.07), 4674));"] } },
          { exercise: { id: "sql-14", level: "PostGIS", title: "Ler geometria", prompt: "Mostre o nome e a geometria em texto legível dos postos.", hint: "Use `ST_AsText(geom)`.", solution: ["SELECT nome, ST_AsText(geom) FROM postos;"] } },
          { exercise: { id: "sql-15", level: "PostGIS", title: "Distância em metros", prompt: "Calcule a distância em metros entre o posto de `id = 1` e a escola de `id = 1`. Os postos estão em 4674 e as escolas em 4326.", hint: "Converta uma das geometrias com `ST_Transform(..., 4674)` e use `::geography` para metros.", solution: ["SELECT ST_Distance(", "  p.geom::geography,", "  ST_Transform(e.geom, 4674)::geography", ") AS dist_m", "FROM postos p, escolas e", "WHERE p.id = 1 AND e.id = 1;"] } },
          { exercise: { id: "sql-16", level: "PostGIS", title: "Buffer", prompt: "Crie um buffer de 500 metros ao redor de cada posto, com resultado em UTM 22S.", hint: "`ST_Buffer(ST_Transform(geom, 31982), 500)`.", solution: ["SELECT id,", "  ST_Buffer(ST_Transform(geom, 31982), 500) AS buffer_500m", "FROM postos;"] } },
          { exercise: { id: "sql-17", level: "PostGIS", title: "Perto de", prompt: "Liste as escolas que estão a até 2 km de algum posto.", hint: "Use `ST_DWithin` com as duas geometrias em 31982 e distância 2000.", solution: ["SELECT DISTINCT e.nome", "FROM escolas e", "JOIN postos p ON ST_DWithin(", "  ST_Transform(e.geom, 31982),", "  ST_Transform(p.geom, 31982),", "  2000", ");"] } },
          { exercise: { id: "sql-18", level: "Análise", title: "Contar por área", prompt: "Conte os hospitais por bairro, incluindo bairros com zero hospitais.", hint: "`LEFT JOIN ... ON ST_Contains(b.geom, h.geom)` e `GROUP BY b.nome`.", solution: ["SELECT b.nome, COUNT(h.id) AS qtd_hospitais", "FROM bairros b", "LEFT JOIN hospitais h ON ST_Contains(b.geom, h.geom)", "GROUP BY b.nome", "ORDER BY qtd_hospitais DESC;"] } },
          { exercise: { id: "sql-19", level: "Análise", title: "Área em hectares", prompt: "Calcule a área de cada bairro em hectares.", hint: "Reprojete para 31982 antes de medir e divida por 10000.", solution: ["SELECT nome,", "  ST_Area(ST_Transform(geom, 31982)) / 10000.0 AS area_ha", "FROM bairros;"] } },
          { exercise: { id: "sql-20", level: "Análise", title: "Vizinho mais próximo", prompt: "Liste os 3 postos mais próximos do ponto (-49.90, -6.07), usando KNN.", hint: "`ORDER BY geom <-> ponto LIMIT 3`, com o ponto em 4674.", solution: ["SELECT nome", "FROM postos", "ORDER BY geom <-> ST_SetSRID(ST_MakePoint(-49.90, -6.07), 4674)", "LIMIT 3;"] } }
        ]
      },
      {
        id: "cola",
        title: "Cola rápida",
        blocks: [
          { ul: ["Criar ponto: `ST_SetSRID(ST_MakePoint(lon, lat), srid)`", "Coluna espacial: `geom GEOMETRY(Point, 4326)` · índice: `USING GIST (geom)` · depois `VACUUM ANALYZE`", "Rotular = `ST_SetSRID` · Reprojetar = `ST_Transform`", "Medir: em SRC métrico (31982, 31983, 31984) ou `::geography`", "Predicados: `ST_Intersects`, `ST_Contains`, `ST_Within`, `ST_Touches`, `ST_DWithin`", "Processos: `ST_Buffer`, `ST_Intersection`, `ST_Union`, `ST_Difference`, `ST_Centroid`", "Contar por região: `LEFT JOIN ... ON ST_Contains(...) GROUP BY` · vizinho mais próximo: `ORDER BY a.geom <-> b.geom LIMIT 1` com `LATERAL`", "Validar: `ST_IsValid`, `ST_IsValidReason`, `ST_MakeValid`", "Raster: `ST_Value`, `ST_SummaryStats`, `ST_Clip`, `ST_MapAlgebra`, `ST_Reclass`", "GiST para uso geral; BRIN só para dados enormes, estáticos e ordenados", "NDVI = (NIR − Verm) / (NIR + Verm)"] }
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
