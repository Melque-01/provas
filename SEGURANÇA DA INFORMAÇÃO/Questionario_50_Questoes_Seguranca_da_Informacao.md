# Questionário — Segurança da Informação

**Tema:** Segurança de Redes — firewalls, arquiteturas, IDS/IPS, honeypot, NGFW/UTM e NAC  
**Base:** Guia de Estudo — Segurança de Redes + 20 questões discursivas  
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar o guia.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões curtas e discursivas, escreva com suas próprias palavras e use exemplos quando pedido.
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

**1.** O que é defesa em profundidade?

- **A)** Várias camadas; se uma falha, a próxima segura.
- **B)** Um único firewall forte no perímetro da rede.
- **C)** Antivírus instalado apenas nos servidores da rede interna.
- **D)** Criptografia aplicada a todo o tráfego da rede.

**2.** Qual é a função principal de um firewall?

- **A)** Remover malwares dos computadores de toda a empresa.
- **B)** Filtrar o tráfego entre redes por regras definidas.
- **C)** Armazenar cópias de segurança dos arquivos da empresa.
- **D)** Criptografar as mensagens de e-mail enviadas pela empresa.

**3.** Como as regras de um firewall são avaliadas?

- **A)** De baixo para cima; vale a última que combina.
- **B)** Em ordem aleatória, a cada pacote recebido hoje.
- **C)** De cima para baixo; vale a primeira que combina.
- **D)** Todas aplicadas ao mesmo tempo, sem ordem definida.

**4.** O que significa “negar tudo por padrão” em um firewall?

- **A)** Negar tudo por padrão; liberar só o necessário.
- **B)** Permitir tudo por padrão; negar exceções conhecidas hoje.
- **C)** Negar apenas os malwares já conhecidos pela empresa.
- **D)** Negar para sempre todo o tráfego de saída.

**5.** Qual é a característica de um firewall *stateful* (com estado)?

- **A)** Decide só pelo cabeçalho de cada pacote, sem memória.
- **B)** Analisa cabeçalho e estado; só libera respostas pedidas dentro.
- **C)** Analisa apenas o conteúdo da aplicação usada na rede.
- **D)** Só funciona com tráfego criptografado por TLS na rede.

**6.** O que faz um servidor proxy?

- **A)** Conecta o computador diretamente ao site, sem intermediários.
- **B)** Instala antivírus no computador de cada usuário hoje.
- **C)** Intermediário que faz pedidos no lugar do usuário.
- **D)** Resolve nomes de domínio para endereços IP usados.

**7.** Qual é a principal limitação do proxy em relação ao HTTPS?

- **A)** O HTTPS é criptografado; sem TLS interceptado, nada aparece.
- **B)** O proxy sempre consegue ler o conteúdo do HTTPS.
- **C)** O HTTPS não pode passar por um proxy algum.
- **D)** O proxy descriptografa o HTTPS sem certificado da empresa.

**8.** Como funciona a arquitetura Dual Homed Host?

- **A)** Um servidor com uma placa e encaminhamento ligado.
- **B)** Um servidor com duas placas e encaminhamento desligado.
- **C)** Dois roteadores com uma DMZ entre eles na rede.
- **D)** Uma rede apenas sem fio, sem firewall algum.

**9.** Quais são os componentes da arquitetura Screened Host?

- **A)** Roteador de filtragem na internet + bastion interno.
- **B)** Dois filtros de rede e uma DMZ ampla.
- **C)** Um único servidor com duas placas de rede.
- **D)** Apenas um servidor proxy, sem filtros extras na rede.

**10.** O que caracteriza a arquitetura Screened Subnet?

- **A)** Um servidor com duas placas de rede distintas.
- **B)** Um roteador e um bastion dentro da rede interna.
- **C)** Uma DMZ entre dois filtros: externo e interno.
- **D)** Apenas VLANs, sem firewall de perímetro na rede.

**11.** Sobre segmentação de redes, qual afirmação é correta?

- **A)** É obrigatório ter mais de um provedor de internet.
- **B)** Só é possível com separação física dos computadores.
- **C)** VLANs, sub-redes e zonas separam setores com um link.
- **D)** Segmentar a rede desativa o firewall do perímetro inteiro.

**12.** Qual é a diferença fundamental entre IDS e IPS?

- **A)** O IDS detecta e avisa; o IPS bloqueia direto.
- **B)** O IDS bloqueia; o IPS apenas avisa da ameaça.
- **C)** Ambos apenas avisam, sem bloquear nada da rede hoje.
- **D)** Ambos são antivírus de rede comuns hoje em dia.

**13.** O que é um falso negativo em detecção de intrusões?

- **A)** Um alarme para algo que não era ataque.
- **B)** Um ataque real que passou sem ser detectado.
- **C)** Um bloqueio de tráfego legítimo pelo sistema usado.
- **D)** Um log de auditoria cheio de eventos recentes.

**14.** Qual é a principal fraqueza da detecção por assinaturas?

- **A)** Gera muitos falsos positivos todos os dias.
- **B)** Precisa aprender o comportamento normal da rede.
- **C)** Não pega ataques novos, como zero-day recentes.
- **D)** Só detecta regras de política da empresa.

**15.** Qual é a principal fraqueza da detecção por anomalias?

- **A)** Gera mais falsos positivos e aprende o normal.
- **B)** Só detecta ataques já conhecidos pelo catálogo usado.
- **C)** Só detecta regras escritas na política interna usada.
- **D)** Não consegue detectar ataques inéditos jamais vistos antes.

**16.** Qual é a diferença entre HIDS/HIPS e NIDS/NIPS?

- **A)** O HIDS vê pacotes; o NIDS vê arquivos locais.
- **B)** O HIDS vê arquivos e processos; o NIDS, pacotes.
- **C)** Ambos só veem tráfego criptografado por TLS na rede.
- **D)** Ambos são firewalls de perímetro da rede usada hoje.

**17.** Qual é a diferença entre honeypot e honeynet?

- **A)** Honeypot é uma rede de iscas; honeynet, uma isca única.
- **B)** Ambos são firewalls da rede interna da empresa usada.
- **C)** Honeypot é uma isca; honeynet é uma rede de iscas.
- **D)** Honeypot é um servidor de produção real da empresa.

**18.** O que um NGFW faz que um firewall básico não faz?

- **A)** Entende aplicação e usuário, com IPS e DPI.
- **B)** Só analisa IP, porta e protocolo do pacote.
- **C)** Só executa antivírus no tráfego que passa hoje.
- **D)** Só cria VPNs para acessos remotos feitos hoje.

**19.** O que é DPI (Deep Packet Inspection)?

- **A)** Inspeção que lê apenas o cabeçalho do pacote.
- **B)** Inspeção que analisa o conteúdo (payload) do pacote.
- **C)** Um método de criptografar o tráfego usado hoje.
- **D)** Um bloqueio total do HTTPS da rede usada.

**20.** Qual é o objetivo do NAC?

- **A)** Apenas distribuir endereços IP na rede da empresa.
- **B)** Apenas filtrar os e-mails recebidos pela empresa hoje.
- **C)** Controlar quem e o que entra na rede.
- **D)** Apenas criptografar o Wi-Fi da empresa inteira usada.

---

## Parte II — Verdadeiro ou falso (questões 21 a 30)

**21.** Um firewall protege contra tudo e garante que todo o conteúdo que passa por ele é inofensivo. **( ) V ( ) F**

**22.** Um firewall *stateless* lembra o estado das conexões e só permite respostas a conexões iniciadas de dentro. **( ) V ( ) F**

**23.** Um proxy pode esconder os endereços internos e guardar páginas já baixadas em cache. **( ) V ( ) F**

**24.** Um proxy consegue inspecionar o conteúdo de HTTPS sem fazer interceptação de TLS. **( ) V ( ) F**

**25.** No Dual Homed Host, o encaminhamento de pacotes fica ligado para permitir a passagem direta entre as duas placas. **( ) V ( ) F**

**26.** O IDS costuma ser passivo: recebe uma cópia do tráfego e não atrapalha a rede. **( ) V ( ) F**

**27.** Um falso positivo do IPS pode bloquear tráfego legítimo. **( ) V ( ) F**

**28.** Um honeypot tem usuários legítimos, por isso qualquer acesso a ele é considerado normal. **( ) V ( ) F**

**29.** Um NGFW consegue identificar qual aplicação está sendo usada mesmo quando várias delas trafegam na porta 443. **( ) V ( ) F**

**30.** UTM e NGFW são equipamentos necessariamente incompatíveis e não podem coexistir. **( ) V ( ) F**

---

## Parte III — Resposta curta (questões 31 a 40)

**31.** O que é defesa em profundidade? Cite três camadas estudadas.

Resposta: ______________________________________________________________________

**32.** O que é “negar tudo por padrão” e por que é uma boa prática?

Resposta: ______________________________________________________________________

**33.** Diferencie firewall *stateless* de firewall *stateful*.

Resposta: ______________________________________________________________________

**34.** O que um proxy faz? Cite uma vantagem de segurança e uma limitação.

Resposta: ______________________________________________________________________

**35.** O que é uma DMZ e por que servidores públicos costumam ficar nela?

Resposta: ______________________________________________________________________

**36.** Diferencie IDS e IPS em uma frase cada.

Resposta: ______________________________________________________________________

**37.** Diferencie falso positivo de falso negativo. Qual é o mais perigoso?

Resposta: ______________________________________________________________________

**38.** Diferencie honeypot de honeynet.

Resposta: ______________________________________________________________________

**39.** O que é DPI e por que o HTTPS dificulta a inspeção?

Resposta: ______________________________________________________________________

**40.** O que é NAC? Diferencie autenticar o usuário de verificar a conformidade do dispositivo.

Resposta: ______________________________________________________________________

---

## Parte IV — Questões discursivas (questões 41 a 50)

**41.** Explique como as regras de um firewall funcionam, incluindo ordem de avaliação, sentido do tráfego (entrada/saída) e o princípio de negar tudo por padrão.

Resposta: ______________________________________________________________________

**42.** Compare as arquiteturas Dual Homed Host, Screened Host e Screened Subnet. Explique qual problema cada uma corrige e qual é a mais segura.

Resposta: ______________________________________________________________________

**43.** Uma loja virtual mantém um servidor web acessível ao público e um banco de dados privado. Qual arquitetura de firewall é adequada? Justifique a distribuição dos serviços.

Resposta: ______________________________________________________________________

**44.** Uma empresa tem um único provedor de internet, mas precisa separar os setores administrativo, visitantes e servidores públicos. Como isso pode ser feito?

Resposta: ______________________________________________________________________

**45.** Diferencie detecção por assinaturas, por anomalias e por diretivas. Dê um exemplo de situação em que cada método seria útil.

Resposta: ______________________________________________________________________

**46.** Compare HIDS/HIPS e NIDS/NIPS. Por que uma alteração maliciosa em arquivos de um computador pode não ser percebida por um sistema de detecção de rede?

Resposta: ______________________________________________________________________

**47.** O que é um honeypot e por que uma organização usaria um servidor-isca? Explique também o que uma honeynet mostra a mais e qual é o risco do honeypot.

Resposta: ______________________________________________________________________

**48.** Explique como um NGFW difere de um firewall básico quando várias aplicações usam a porta 443. Por que o IPS integrado pode bloquear uma ameaça mesmo com a porta liberada? Qual é a dificuldade de inspecionar HTTPS?

Resposta: ______________________________________________________________________

**49.** Quais são os papéis do servidor de políticas, do servidor de autenticação e dos switches/pontos de acesso em uma implantação NAC? Como IEEE 802.1X e RADIUS trabalham juntos no Wi-Fi corporativo?

Resposta: ______________________________________________________________________

**50.** Um notebook corporativo está autenticado, mas desatualizado. Como um NAC poderia lidar com esse caso? Em que o antigo NAP da Microsoft se relacionava com essa ideia?

Resposta: ______________________________________________________________________

---
---

# Gabarito e critérios de correção

> **Atenção:** não leia esta parte antes de responder. Use o gabarito para corrigir e voltar ao guia nos pontos em que errar.

## Parte I — Múltipla escolha

| Questão | Resposta | Comentário curto |
|---|---|---|
| 1 | **A** | Defesa em profundidade = várias camadas independentes. |
| 2 | **B** | Firewall filtra o tráfego entre redes por regras. |
| 3 | **C** | Regras são lidas de cima para baixo; a primeira que combina vale. |
| 4 | **A** | Negar por padrão e liberar só o necessário é menor privilégio. |
| 5 | **B** | Stateful mantém o estado da conexão e só libera respostas solicitadas. |
| 6 | **C** | Proxy é intermediário e permite filtro, log e cache. |
| 7 | **A** | HTTPS é criptografado; sem interceptação TLS o conteúdo fica ilegível. |
| 8 | **B** | Duas placas, encaminhamento desligado, passagem só via serviço/proxy. |
| 9 | **A** | Roteador de filtragem + bastion dentro da rede interna. |
| 10 | **C** | DMZ entre filtro externo e filtro interno. |
| 11 | **C** | VLANs, sub-redes e zonas separam setores com um só link de saída. |
| 12 | **A** | IDS alerta; IPS fica em linha e bloqueia. |
| 13 | **B** | Falso negativo = ataque real não detectado; é o mais perigoso. |
| 14 | **C** | Assinaturas só reconhecem ataques conhecidos. |
| 15 | **A** | Anomalias geram mais falsos positivos e exigem aprendizado do normal. |
| 16 | **B** | HIDS vê o host; NIDS vê os pacotes da rede. |
| 17 | **C** | Honeypot é uma isca; honeynet é uma rede de iscas. |
| 18 | **A** | NGFW entende aplicação/usuário, tem IPS e DPI. |
| 19 | **B** | DPI inspeciona o payload, não só o cabeçalho. |
| 20 | **C** | NAC controla acesso e pode checar a postura do dispositivo. |

## Parte II — Verdadeiro ou falso

| Questão | Resposta | Correção |
|---|---|---|
| 21 | **F** | O firewall controla por onde o tráfego passa; não garante que o conteúdo é inofensivo. |
| 22 | **F** | Quem lembra o estado é o *stateful*; o *stateless* não tem memória. |
| 23 | **V** | São funções típicas do proxy. |
| 24 | **F** | Sem interceptação de TLS, o proxy não vê o conteúdo do HTTPS. |
| 25 | **F** | O encaminhamento fica desligado; a passagem depende de um serviço/proxy. |
| 26 | **V** | O IDS costuma receber cópia do tráfego, sem ficar no caminho. |
| 27 | **V** | Falso positivo do IPS pode bloquear tráfego legítimo. |
| 28 | **F** | Ninguém legítimo precisa usar o honeypot; qualquer acesso é suspeito. |
| 29 | **V** | O NGFW identifica aplicações mesmo na mesma porta. |
| 30 | **F** | São eixos diferentes; muitos UTMs têm recursos de NGFW e vice-versa. |

## Parte III — Resposta curta

**31.** É colocar várias camadas de proteção para que, se uma falhar, a próxima ainda segure o ataque. Exemplos: firewall, IDS/IPS, honeypot, NGFW/UTM e NAC.

**32.** Negar todo o tráfego por padrão e liberar apenas o que for necessário. É uma boa prática porque aplica o princípio do menor privilégio e reduz a superfície de ataque.

**33.** *Stateless* decide apenas pelo cabeçalho de cada pacote (IP, porta, protocolo), sem memória, e é rápido e simples, mas esquece o contexto. *Stateful* analisa o cabeçalho e o estado da conexão, lembrando quem saiu e só deixando voltar respostas de conexões iniciadas de dentro.

**34.** O proxy é um intermediário: o computador pede ao proxy, e o proxy faz o pedido em nome dele. Vantagem: esconde os endereços internos, filtra conteúdo, registra acessos e faz cache. Limitação: HTTPS é criptografado e, sem interceptação de TLS, o proxy não vê o conteúdo; também pode virar gargalo ou ponto único de falha, e aplicações que não usam o proxy podem escapar do controle.

**35.** DMZ é uma sub-rede intermediária entre dois filtros: um externo, do lado da internet, e um interno, do lado da rede da empresa. Servidores públicos (site, e-mail, DNS) ficam na DMZ para que, se forem invadidos, o atacante ainda precise atravessar o filtro interno para chegar aos dados privados.

**36.** IDS: vê e avisa, normalmente de forma passiva, recebendo uma cópia do tráfego. IPS: fica em linha, vê e age, podendo descartar pacotes, encerrar conexões e bloquear origens.

**37.** Falso positivo é um alarme para algo que não era ataque. Falso negativo é um ataque real que passa sem ser detectado. O falso negativo é o mais perigoso, porque a ameaça entra sem aviso.

**38.** Honeypot é um sistema-isca, sem valor real, isolado e monitorado; como ninguém legítimo precisa usá-lo, qualquer acesso é suspeito. Honeynet é uma rede inteira de honeypots, simulando um ambiente real, que permite observar movimentação lateral, varreduras e a cadeia completa do ataque.

**39.** DPI é a inspeção que olha além do cabeçalho e analisa o conteúdo (payload) do pacote, permitindo reconhecer aplicações, malware e vazamento de dados. O HTTPS dificulta porque o conteúdo está criptografado por TLS e ilegível; para inspecionar, é preciso descriptografar e recriptografar (inspeção TLS), o que consome processamento, tem implicações de privacidade e pode falhar com *certificate pinning*.

**40.** NAC (Network Access Control) controla quem e o que pode se conectar à rede e com qual nível de acesso, seguindo políticas. Autenticar é provar quem é o usuário (usuário e senha, certificado, MFA). Verificar conformidade (postura) é checar como está o dispositivo: antivírus ativo, sistema atualizado, firewall local ligado. Um usuário legítimo pode estar com um notebook infectado: a identidade está correta, mas o dispositivo é um risco.

## Parte IV — Questões discursivas

**41.** Uma regra de firewall tem a forma: “se o tráfego vem de [origem], vai para [destino], usa [porta/protocolo], então [permitir/negar/registrar]”. As regras são lidas de cima para baixo e a primeira que combina vale. Também importa o sentido: entrada (de fora para dentro) e saída (de dentro para fora). A boa prática é negar tudo por padrão e liberar apenas o necessário (menor privilégio). O firewall controla por onde o tráfego passa, mas não garante que o conteúdo seja inofensivo.

**42.** Dual Homed Host: um servidor com duas placas de rede, uma para a internet e outra para a rede interna, com o encaminhamento de pacotes desligado; a comunicação só atravessa por um serviço/proxy rodando nele. Fraqueza: é uma única máquina protegendo tudo; se cair ou for invadida, a rede interna fica exposta. Screened Host: um roteador de filtragem voltado para a internet e um Bastion Host dentro da rede interna; o roteador só deixa o tráfego externo chegar ao bastion. Vantagem: duas camadas. Fraqueza: o bastion está dentro da rede interna; se for comprometido, o atacante já está lá dentro. Screened Subnet: cria uma DMZ entre dois filtros, um externo e um interno; os servidores públicos ficam na DMZ e a rede interna atrás do segundo filtro. É a mais segura: se um servidor público for invadido, o atacante ainda enfrenta o filtro interno.

**43.** A arquitetura adequada é a Screened Subnet (sub-rede filtrada), com DMZ entre dois filtros. O servidor web fica na DMZ, acessível ao público; o banco de dados fica na rede interna, atrás do filtro interno, sem acesso direto da internet. Se o servidor web for comprometido, o atacante ainda precisa atravessar o filtro interno para alcançar o banco. Isso aplica segmentação e menor privilégio, separando o serviço público dos dados privados.

**44.** Pode-se segmentar internamente com sub-redes diferentes, VLANs e zonas no firewall, mantendo um único link de internet. Exemplo: visitantes acessam só a internet; administrativo acessa recursos internos e internet; servidores públicos ficam na DMZ, acessíveis de fora, mas sem acesso livre à rede interna. Regras entre zonas definem quem fala com quem. O provedor único não impede a separação, porque ela acontece dentro da rede da empresa.

**45.** Assinaturas: procuram padrões de ataques já conhecidos; são precisas para ataques conhecidos, mas não pegam zero-day. Exemplo: detectar um malware cujo padrão já está no catálogo. Anomalias: procuram comportamento que foge do normal; podem pegar ataques inéditos, mas geram mais falsos positivos e precisam aprender o “normal”. Exemplo: tráfego de madrugada em volume muito acima do habitual. Diretivas (políticas): verificam se o tráfego viola uma regra definida pela empresa; refletem a política da organização, mas só detectam o que está escrito nas regras. Exemplo: acesso a uma categoria de site proibida pela política interna.

**46.** HIDS/HIPS ficam instalados no computador e enxergam arquivos, processos, logs, registro e integridade do sistema. NIDS/NIPS ficam em pontos da rede e enxergam os pacotes que passam. Uma alteração maliciosa em arquivos feita localmente (pendrive, usuário com acesso físico, processo interno) não gera tráfego de rede, então o NIDS não a percebe; além disso, tráfego criptografado esconde o conteúdo. Só o HIDS, que está no host, consegue ver a alteração.

**47.** Honeypot é um sistema-isca, sem valor real, isolado e monitorado, que parece interessante para o atacante. Como ninguém legítimo precisa usá-lo, qualquer acesso é suspeito. A organização o usa para observar técnicas, ferramentas e origem dos atacantes, detectar ameaças cedo, distrair atacantes dos sistemas reais e gerar informação para melhorar as defesas. Risco: se mal isolado, o atacante pode usá-lo como trampolim. Honeynet é uma rede inteira de honeypots, simulando um ambiente real; mostra a movimentação lateral, varreduras de rede, a cadeia completa do ataque e a interação entre sistemas diferentes.

**48.** O firewall básico decide por IP, porta e protocolo. Hoje quase tudo usa a porta 443: sites, videochamada, redes sociais, nuvem e malware; para o firewall básico, tudo parece igual. O NGFW entende qual aplicação está sendo usada (mesmo na mesma porta), qual usuário, tem IPS integrado e usa DPI. O IPS integrado bloqueia mesmo com a porta liberada porque porta liberada só significa que o caminho está aberto, não que o conteúdo é seguro; o IPS examina o que trafega e bloqueia se reconhecer um ataque. Inspecionar HTTPS é difícil porque o conteúdo está criptografado por TLS; é preciso descriptografar e recriptografar (inspeção TLS), usando um certificado da empresa instalado nas máquinas, o que consome processamento, tem implicações de privacidade e pode falhar com aplicações que fixam o certificado (*certificate pinning*).

**49.** O servidor de políticas guarda as regras e decide o que fazer com cada conexão. O servidor de autenticação (por exemplo, RADIUS, ligado ao AD/LDAP) confirma a identidade. Os switches e pontos de acesso aplicam a decisão: liberam, bloqueiam ou isolam. No Wi-Fi corporativo com 802.1X, o dispositivo do usuário é o suplicante, o AP ou switch é o autenticador e o servidor de autenticação é o RADIUS. O funcionário tenta conectar; o AP só aceita tráfego de autenticação; o AP repassa as credenciais ao RADIUS; o RADIUS valida (por exemplo, no Active Directory); a resposta volta ao AP; o AP libera ou mantém bloqueado.

**50.** O NAC verifica a conformidade (postura) do dispositivo, não só a identidade. Se o notebook está autenticado, mas desatualizado, o NAC pode colocá-lo em quarentena ou em uma VLAN de remediação, onde ele só alcança o que precisa para se corrigir (como o servidor de atualizações). Depois de corrigido, o dispositivo é reavaliado e liberado. O antigo NAP da Microsoft tinha a mesma ideia: checar a “saúde” do computador (antivírus, firewall, atualizações) e restringir quem não estivesse em conformidade. Foi descontinuado, mas o conceito continua nos NACs atuais.

---

**Fim do questionário.**
