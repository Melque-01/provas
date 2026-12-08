# Questionário — Banco de Dados

**Tema:** Geoprocessamento com PostgreSQL e PostGIS
**Base:** Apostila do professor — 2026/2
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar a apostila.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões de código, compare as alternativas com calma; só depois confira o gabarito.
4. Só depois de terminar, confira o **Gabarito e critérios de correção** no final.
5. Se errar, volte ao capítulo correspondente da apostila e refaça a questão.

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

**1.** O que caracteriza a componente descritiva de um dado geográfico?

- **A)** As coordenadas da feição
- **B)** Os atributos, como nome e data
- **C)** O sistema de referência
- **D)** O tipo de geometria

**2.** Qual fenômeno é mais adequado ao modelo raster?

- **A)** Divisas de lotes
- **B)** Rede de postes
- **C)** Limites de municípios
- **D)** Variação da temperatura em uma região

**3.** Uma base está em SAD69 e outra em SIRGAS 2000. Antes de cruzá-las, deve-se:

- **A)** Converter uma delas com `ST_Transform`
- **B)** Usá-las diretamente, pois são equivalentes
- **C)** Trocar o SRID de uma com `ST_SetSRID`
- **D)** Converter as duas para WKT

**4.** Qual fuso UTM contém a longitude -44°?

- **A)** 21
- **B)** 22
- **C)** 23
- **D)** 24

**5.** Uma coluna foi criada como `placa CHAR(7) NOT NULL UNIQUE`. É correto afirmar que ela:

- **A)** Aceita valores repetidos, desde que não nulos
- **B)** Aceita apenas um valor nulo
- **C)** Não aceita nulos nem repetições
- **D)** É obrigatoriamente chave estrangeira

**6.** Qual propriedade ACID garante que os dados confirmados sobrevivam a uma queda de energia?

- **A)** Durabilidade
- **B)** Atomicidade
- **C)** Consistência
- **D)** Isolamento

**7.** Para listar todos os clientes, inclusive os que nunca compraram, usa-se:

- **A)** `clientes JOIN compras`
- **B)** `clientes LEFT JOIN compras`
- **C)** `clientes CROSS JOIN compras`
- **D)** `compras JOIN clientes`

**8.** Qual WKT está escrito corretamente?

- **A)** `POLYGON(0 0, 1 0, 1 1, 0 0)`
- **B)** `POLYGON((0 0, 1 0, 1 1))`
- **C)** `POLYGON((0,0 1,0 1,1 0,0))`
- **D)** `POLYGON((0 0, 1 0, 1 1, 0 0))`

**9.** Qual função devolve uma nova geometria?

- **A)** `ST_Contains`
- **B)** `ST_Touches`
- **C)** `ST_DWithin`
- **D)** `ST_Difference`

**10.** Sobre `ST_Within(a, b)`, é correto afirmar que equivale a:

- **A)** `ST_Contains(a, b)`
- **B)** `ST_Contains(b, a)`
- **C)** `ST_Touches(a, b)`
- **D)** `ST_Disjoint(a, b)`

**11.** Na fase de filtro, o índice GiST compara:

- **A)** Os contornos exatos
- **B)** Os atributos da tabela
- **C)** Os retângulos envolventes
- **D)** Os centroides

**12.** Um pixel tem NIR = 0,30 e vermelho = 0,30. Seu NDVI é:

- **A)** 0
- **B)** 0,30
- **C)** 0,60
- **D)** 1

**13.** Qual código EPSG corresponde ao SIRGAS 2000 / UTM 23S?

- **A)** 31983
- **B)** 4674
- **C)** 4326
- **D)** 3857

**14.** Qual descrição corresponde ao modelo vetorial?

- **A)** Divide o espaço em uma grade de células, cada uma com um valor
- **B)** Representa feições por pontos, linhas e polígonos, com limites definidos
- **C)** Armazena apenas imagens de satélite e modelos digitais de elevação
- **D)** Guarda somente atributos textuais, sem geometria

**15.** O que `ST_DWithin(a, b, 300)` verifica?

- **A)** Se a distância entre a e b é maior que 300
- **B)** Se a e b têm exatamente 300 pontos
- **C)** Se a área comum entre a e b é de 300 m²
- **D)** Se a distância entre a e b é de até 300 unidades

**16.** Para qual cenário o índice BRIN é mais indicado?

- **A)** Tabelas pequenas com muitas escritas
- **B)** Consultas por chave primária
- **C)** Tabelas gigantes, estáticas e com registros ordenados no disco
- **D)** Dados sem qualquer ordem física no disco

**17.** Qual função do PostGIS raster recorta o raster pelo contorno de uma geometria?

- **A)** `ST_Value`
- **B)** `ST_SummaryStats`
- **C)** `ST_Clip`
- **D)** `ST_Reclass`

**18.** Em um `LEFT JOIN`, por que usar `COUNT(o.id)` em vez de `COUNT(*)` para contar ocorrências?

- **A)** Porque `COUNT(*)` conta apenas linhas nulas
- **B)** Porque `COUNT(o.id)` ignora os nulos e devolve zero para quem não tem ocorrência
- **C)** Porque `COUNT(o.id)` soma as áreas das ocorrências
- **D)** Porque `COUNT(*)` apaga as linhas sem par

**19.** Qual é a diferença entre `ST_Intersects` e `ST_Intersection`?

- **A)** `ST_Intersects` devolve verdadeiro/falso; `ST_Intersection` devolve a geometria da parte comum
- **B)** As duas devolvem verdadeiro/falso
- **C)** As duas devolvem uma geometria
- **D)** `ST_Intersection` só funciona com raster

**20.** Qual é a unidade do resultado de uma medição feita com o tipo `GEOGRAPHY`?

- **A)** Graus
- **B)** Hectares
- **C)** Pixels
- **D)** Metros

---

## Parte II — Verdadeiro ou falso (questões 21 a 30)

**21.** No WKT, a latitude (Y) vem antes da longitude (X). **( ) V ( ) F**

**22.** `ST_SetSRID` move as coordenadas para o novo sistema de referência. **( ) V ( ) F**

**23.** Para medir áreas em uma coluna `GEOMETRY` em 4326, é necessário reprojetar para um SRC métrico ou usar `GEOGRAPHY`. **( ) V ( ) F**

**24.** O `LEFT JOIN` mantém todas as linhas da tabela da esquerda, mesmo sem correspondência. **( ) V ( ) F**

**25.** O `WHERE` pode filtrar grupos usando funções de agregação como `SUM`. **( ) V ( ) F**

**26.** Uma view materializada guarda o resultado e precisa ser atualizada com `REFRESH MATERIALIZED VIEW`. **( ) V ( ) F**

**27.** O índice GiST é criado com `USING GIST` e acelera consultas espaciais usando retângulos envolventes. **( ) V ( ) F**

**28.** `ST_Distance(a, b) < d` usa o índice espacial melhor que `ST_DWithin(a, b, d)`. **( ) V ( ) F**

**29.** O modelo raster é mais adequado para fenômenos contínuos, como altitude e temperatura. **( ) V ( ) F**

**30.** Um polígono WKT não precisa fechar o anel no primeiro ponto. **( ) V ( ) F**

---

## Parte III — Aplicação: SQL e PostGIS (questões 31 a 40)

> Escolha a consulta que resolve cada problema. Base: `equipes(id, nome, base)`, `ocorrencias(id, equipe_id, tipo, area_ha, situacao)`, `zonas(id, nome, moradores, geom)`, `nascentes(id, nome, vazao, geom)`, `fazendas(id, nome, geom)`, `corregos(id, nome, geom)`.

**31.** Qual consulta lista o tipo e a área das ocorrências abertas, da maior para a menor?

- **A)** `SELECT tipo, area_ha FROM ocorrencias ORDER BY area_ha DESC;`
- **B)** `SELECT tipo, SUM(area_ha) FROM ocorrencias WHERE situacao = 'aberta';`
- **C)** `SELECT tipo, area_ha FROM ocorrencias WHERE situacao = 'aberta' ORDER BY area_ha DESC;`
- **D)** `SELECT tipo, area_ha FROM ocorrencias WHERE area_ha > 0 ORDER BY tipo;`

**32.** Qual consulta mostra a área média das ocorrências por situação?

- **A)** `SELECT situacao, round(AVG(area_ha), 2) AS media FROM ocorrencias GROUP BY situacao;`
- **B)** `SELECT AVG(area_ha) FROM ocorrencias WHERE situacao IS NOT NULL;`
- **C)** `SELECT situacao, SUM(area_ha) FROM ocorrencias GROUP BY situacao;`
- **D)** `SELECT situacao, COUNT(*) FROM ocorrencias ORDER BY situacao;`

**33.** Qual consulta lista as equipes com mais de duas ocorrências?

- **A)** `SELECT e.nome FROM equipes e WHERE e.id > 2;`
- **B)** `SELECT COUNT(*) FROM ocorrencias WHERE equipe_id > 2;`
- **C)** `SELECT e.nome, COUNT(*) FROM equipes e LEFT JOIN ocorrencias o ON o.equipe_id = e.id GROUP BY e.nome WHERE COUNT(*) > 2;`
- **D)** `SELECT e.nome, COUNT(*) AS qtd FROM equipes e JOIN ocorrencias o ON o.equipe_id = e.id GROUP BY e.nome HAVING COUNT(*) > 2;`

**34.** Qual sequência exclui todas as ocorrências dentro de uma transação, confere com `SELECT` e desfaz a operação?

- **A)** `BEGIN; DELETE FROM ocorrencias; SELECT COUNT(*) FROM ocorrencias; COMMIT;`
- **B)** `BEGIN; DELETE FROM ocorrencias; SELECT COUNT(*) FROM ocorrencias; ROLLBACK;`
- **C)** `DELETE FROM ocorrencias; SELECT COUNT(*) FROM ocorrencias; ROLLBACK;`
- **D)** `BEGIN; SELECT COUNT(*) FROM ocorrencias; DELETE FROM ocorrencias; COMMIT;`

**35.** Qual consulta mostra o nome e as coordenadas (longitude e latitude, EPSG 4326) de cada nascente?

- **A)** `SELECT nome, ST_X(geom), ST_Y(geom) FROM nascentes;`
- **B)** `SELECT nome, ST_Transform(geom, 4326) FROM nascentes;`
- **C)** `SELECT nome, ST_X(ST_Transform(geom, 4326)) AS lon, ST_Y(ST_Transform(geom, 4326)) AS lat FROM nascentes;`
- **D)** `SELECT nome, ST_SetSRID(geom, 4326) FROM nascentes;`

**36.** Qual consulta lista as nascentes que estão dentro de alguma fazenda, com o nome da fazenda?

- **A)** `SELECT n.nome, f.nome FROM nascentes n JOIN fazendas f ON ST_Within(n.geom, f.geom);`
- **B)** `SELECT n.nome, f.nome FROM nascentes n JOIN fazendas f ON ST_Contains(n.geom, f.geom);`
- **C)** `SELECT n.nome, f.nome FROM nascentes n CROSS JOIN fazendas f;`
- **D)** `SELECT n.nome, f.nome FROM nascentes n, fazendas f WHERE ST_Distance(n.geom, f.geom) > 0;`

**37.** Qual consulta calcula quantos quilômetros do córrego passam dentro de cada zona?

- **A)** `SELECT z.nome, ST_Length(c.geom) FROM zonas z JOIN corregos c ON ST_Intersects(c.geom, z.geom) ORDER BY z.nome;`
- **B)** `SELECT SUM(ST_Length(c.geom)) FROM corregos c;`
- **C)** `SELECT z.nome, ST_Area(ST_Intersection(c.geom, z.geom)) FROM zonas z JOIN corregos c ON ST_Intersects(c.geom, z.geom);`
- **D)** `SELECT z.nome, round((ST_Length(ST_Intersection(c.geom, z.geom)) / 1000)::numeric, 2) AS km FROM zonas z JOIN corregos c ON ST_Intersects(c.geom, z.geom) ORDER BY km DESC;`

**38.** Qual consulta calcula a área total em hectares a até 500 m de alguma nascente, sem contar sobreposições?

- **A)** `SELECT SUM((ST_Area(ST_Buffer(geom, 500)) / 10000)::numeric) AS ha FROM nascentes;`
- **B)** `SELECT round((ST_Area(ST_Union(ST_Buffer(geom, 500))) / 10000)::numeric, 1) AS ha FROM nascentes;`
- **C)** `SELECT round((ST_Area(ST_Buffer(geom, 500)) / 10000)::numeric, 1) AS ha FROM nascentes;`
- **D)** `SELECT round(ST_Area(ST_Union(geom))::numeric, 1) AS ha FROM nascentes;`

**39.** Qual consulta conta nascentes por zona, incluindo as zonas que não têm nenhuma?

- **A)** `SELECT z.nome AS zona, COUNT(n.id) AS nascentes FROM zonas z LEFT JOIN nascentes n ON ST_Contains(z.geom, n.geom) GROUP BY z.id, z.nome ORDER BY nascentes DESC, z.nome;`
- **B)** `SELECT z.nome, COUNT(*) FROM zonas z JOIN nascentes n ON ST_Contains(z.geom, n.geom) GROUP BY z.nome;`
- **C)** `SELECT z.nome, COUNT(n.id) FROM zonas z RIGHT JOIN nascentes n ON ST_Contains(z.geom, n.geom) GROUP BY z.nome;`
- **D)** `SELECT COUNT(*) FROM zonas;`

**40.** Qual consulta encontra a fazenda mais próxima de cada nascente usando KNN e `LATERAL`?

- **A)** `SELECT n.nome, f.nome FROM nascentes n, fazendas f ORDER BY ST_Distance(n.geom, f.geom) LIMIT 1;`
- **B)** `SELECT n.nome, ST_Union(f.geom) FROM nascentes n JOIN fazendas f ON ST_Intersects(n.geom, f.geom) GROUP BY n.nome;`
- **C)** `SELECT n.nome, v.nome FROM nascentes n CROSS JOIN LATERAL (SELECT f.nome FROM fazendas f ORDER BY n.geom <-> f.geom LIMIT 1) AS v;`
- **D)** `SELECT n.nome, f.nome FROM nascentes n JOIN fazendas f ON ST_Distance(n.geom, f.geom) = (SELECT MIN(ST_Distance(n.geom, f.geom)) FROM fazendas f);`

---

## Parte IV — Análise e projeto (questões 41 a 50)

**41.** Um colega mediu a área de um sítio com `ST_Area(geom)` e obteve 0,0000123. O que aconteceu e como corrigir?

- **A)** O banco está sem PostGIS; instalar a extensão resolve.
- **B)** Falta índice GiST; criar o índice devolve a área correta.
- **C)** O valor já está em hectares; basta multiplicar por 10000.
- **D)** A geometria está em SRC geográfico (graus), então a área saiu em graus². Corrija com `ST_Transform(geom, 31982)` antes do `ST_Area` ou use `geom::geography`.

**42.** Por que trocar `ST_Distance(a, b) < 200` por `ST_DWithin(a, b, 200)` torna a consulta mais rápida?

- **A)** Porque `ST_DWithin` calcula a área em vez da distância.
- **B)** Porque `ST_DWithin` usa o índice espacial: descarta pelos retângulos envolventes e faz o teste exato só nos candidatos.
- **C)** Porque `ST_Distance` não aceita geometrias em 4326.
- **D)** Porque `ST_DWithin` ignora o SRID das geometrias.

**43.** Uma empresa de aviação quer calcular distâncias entre aeroportos de vários países. Que tipo do PostGIS você recomendaria?

- **A)** `GEOGRAPHY`, porque mede sobre a superfície curva e devolve metros mesmo em longas distâncias entre países.
- **B)** `GEOMETRY` em 4326, porque graus sempre dão distâncias exatas.
- **C)** raster, porque aeroportos são células de uma grade.
- **D)** `GEOMETRY` em 3857, porque é a projeção dos mapas da web.

**44.** Qual alternativa diferencia componente espacial e descritiva de um dado geográfico?

- **A)** Espacial = atributos (nome, data); descritiva = coordenadas.
- **B)** Espacial = só raster; descritiva = só vetorial.
- **C)** Espacial = onde está (coordenadas/geometria); descritiva = o que é (atributos). Em uma nascente, o ponto é espacial e o nome/vazão são descritivos.
- **D)** As duas expressões são sinônimos de SRC.

**45.** Por que bases em SAD69 e SIRGAS 2000 não devem ser misturadas sem conversão?

- **A)** Datum é o tamanho do pixel; misturar bases só muda as cores do mapa.
- **B)** SAD69 e SIRGAS 2000 são equivalentes, então não precisa converter.
- **C)** Basta trocar o rótulo com `ST_SetSRID` para alinhar as bases.
- **D)** Datum posiciona o elipsoide em relação à Terra. SAD69 e SIRGAS 2000 podem diferir dezenas de metros; é preciso `ST_Transform`.

**46.** Como o índice espacial acelera uma consulta?

- **A)** Filtro pelos retângulos envolventes e refinamento com o teste geométrico exato só nos candidatos.
- **B)** Compactação e descompactação da geometria.
- **C)** Autenticação e autorização do usuário.
- **D)** Buffer e união das geometrias.

**47.** Qual alternativa diferencia `INNER JOIN` e `LEFT JOIN`?

- **A)** `INNER JOIN` mantém todas as linhas da esquerda; `LEFT JOIN` só os pares.
- **B)** `LEFT JOIN` mantém todas as linhas da esquerda, com `NULL` à direita quando não há par; é o certo para listar equipes sem ocorrências.
- **C)** Os dois devolvem sempre o mesmo resultado.
- **D)** `LEFT JOIN` só funciona com colunas PostGIS.

**48.** O que é uma transação e qual o papel de `BEGIN`, `COMMIT` e `ROLLBACK`?

- **A)** `BEGIN` confirma; `COMMIT` inicia; `ROLLBACK` apaga a tabela.
- **B)** Transação só existe em planilhas eletrônicas.
- **C)** `ROLLBACK` confirma parcialmente as alterações.
- **D)** Transação é uma unidade indivisível: `BEGIN` inicia, `COMMIT` confirma, `ROLLBACK` desfaz.

**49.** Qual alternativa diferencia `GEOMETRY` e `GEOGRAPHY`?

- **A)** `GEOMETRY` usa o elipsoide; `GEOGRAPHY` o plano cartesiano.
- **B)** As duas são iguais em precisão, funções e velocidade.
- **C)** `GEOMETRY`: plano, unidade do SRC, mais rápido e completo; `GEOGRAPHY`: elipsoide, sempre metros, mais lento. Use `GEOGRAPHY` para longas distâncias.
- **D)** `GEOGRAPHY` só aceita raster.

**50.** Qual alternativa define o NDVI e sua leitura?

- **A)** NDVI = (NIR − Vermelho) / (NIR + Vermelho): acima de 0,6 é vegetação densa; perto de zero, solo exposto; negativo costuma ser água, nuvem ou sombra.
- **B)** NDVI = (NIR + Vermelho) / 2; o resultado é sempre positivo.
- **C)** NDVI = área / perímetro; mede densidade populacional.
- **D)** NDVI = Vermelho − NIR; serve para calcular relevo.

---

# Gabarito e critérios de correção

> **Atenção:** não leia esta parte antes de responder. Use o gabarito para corrigir e voltar à apostila nos pontos em que errar.

## Parte I — Múltipla escolha

| Questão | Resposta | Comentário curto |
|---|---|---|
| 1 | **B** | A componente descritiva são os atributos; coordenadas são a parte espacial. |
| 2 | **D** | Temperatura é contínua; as demais são feições discretas. |
| 3 | **A** | SAD69 e SIRGAS 2000 diferem dezenas de metros; é preciso recalcular as coordenadas. |
| 4 | **C** | (−44 + 180) / 6 = 22,67; parte inteira 22 + 1 = fuso 23. |
| 5 | **C** | `NOT NULL` impede nulos e `UNIQUE` impede repetições. |
| 6 | **A** | Durabilidade: o que recebeu `COMMIT` é permanente. |
| 7 | **B** | O `LEFT JOIN` mantém todas as linhas da tabela da esquerda. |
| 8 | **D** | Parênteses duplos, espaço entre X e Y e anel fechado. |
| 9 | **D** | As outras são predicados e devolvem verdadeiro ou falso. |
| 10 | **B** | "A dentro de B" é o mesmo que "B contém A". |
| 11 | **C** | O contorno exato só é testado no refinamento. |
| 12 | **A** | (0,30 − 0,30) / (0,30 + 0,30) = 0. |
| 13 | **A** | 31983 é SIRGAS 2000 / UTM 23S; 4674 é geográfico; 4326 é WGS84; 3857 é Web Mercator. |
| 14 | **B** | Vetorial usa pontos, linhas e polígonos; raster usa células. |
| 15 | **D** | `ST_DWithin` é verdadeiro quando a distância é menor ou igual a d. |
| 16 | **C** | BRIN resume blocos; só vale a pena em tabelas enormes, quase estáticas e ordenadas fisicamente. |
| 17 | **C** | `ST_Clip` recorta o raster pela geometria; `ST_Value` lê um pixel e `ST_SummaryStats` resume. |
| 18 | **B** | `COUNT(*)` conta a linha nula criada pelo `LEFT JOIN`; `COUNT(o.id)` ignora nulos e devolve zero. |
| 19 | **A** | `ST_Intersects` é predicado; `ST_Intersection` devolve a geometria comum. |
| 20 | **D** | `GEOGRAPHY` mede sobre o elipsoide e sempre devolve metros. |

## Parte II — Verdadeiro ou falso

| Questão | Resposta | Comentário curto |
|---|---|---|
| 21 | **F** | No WKT, X (longitude) vem antes de Y (latitude). |
| 22 | **F** | `ST_SetSRID` só troca o rótulo; para mover coordenadas use `ST_Transform`. |
| 23 | **V** | Em 4326 a área sai em graus²; reprojete para UTM ou use `::geography`. |
| 24 | **V** | O `LEFT JOIN` mantém a esquerda e preenche a direita com `NULL`. |
| 25 | **F** | Agregações não podem ir no `WHERE`; use `HAVING` depois do `GROUP BY`. |
| 26 | **V** | A view materializada guarda o resultado e precisa de `REFRESH MATERIALIZED VIEW`. |
| 27 | **V** | GiST usa retângulos envolventes e acelera buscas espaciais. |
| 28 | **F** | `ST_DWithin` usa o índice; `ST_Distance(a, b) < d` calcula todos os pares. |
| 29 | **V** | Raster é o modelo de fenômenos contínuos como altitude, temperatura e chuva. |
| 30 | **F** | O anel do polígono precisa fechar repetindo o primeiro ponto. |

## Parte III — Aplicação: SQL e PostGIS

| Questão | Resposta | Comentário curto |
|---|---|---|
| 31 | **C** | `WHERE` filtra abertas; `ORDER BY area_ha DESC` ordena. |
| 32 | **A** | `AVG` por grupo, com `GROUP BY situacao`. |
| 33 | **D** | `HAVING` filtra grupos; `WHERE COUNT(*) > 2` é inválido. |
| 34 | **B** | `BEGIN` → `DELETE` → `SELECT` → `ROLLBACK` desfaz tudo. |
| 35 | **C** | Reprojetar para 4326 antes de ler X e Y. |
| 36 | **A** | `ST_Within(nascente, fazenda)` é o predicado correto. |
| 37 | **D** | `ST_Intersection` da linha com a zona, medida com `ST_Length`. |
| 38 | **B** | `ST_Union` elimina as sobreposições dos buffers. |
| 39 | **A** | `LEFT JOIN` mantém zonas vazias e `COUNT(n.id)` devolve zero. |
| 40 | **C** | `<->` ordena por distância com índice; `LATERAL` repete por nascente. |

## Parte IV — Análise e projeto

| Questão | Resposta | Comentário curto |
|---|---|---|
| 41 | **D** | Área em graus²: reprojetar para métrico ou usar `::geography`. |
| 42 | **B** | `ST_DWithin` é predicado indexável; `ST_Distance < d` calcula todos os pares. |
| 43 | **A** | `GEOGRAPHY` mede no elipsoide e devolve metros em longas distâncias. |
| 44 | **C** | Espacial = onde; descritiva = o quê (atributos). |
| 45 | **D** | SAD69 e SIRGAS 2000 diferem de dezenas de metros; `ST_Transform`, não `ST_SetSRID`. |
| 46 | **A** | Filtro por bounding boxes e refinamento exato nos candidatos. |
| 47 | **B** | `LEFT JOIN` mantém a esquerda com `NULL` quando não há par. |
| 48 | **D** | `BEGIN` inicia, `COMMIT` confirma, `ROLLBACK` desfaz. |
| 49 | **C** | `GEOMETRY` plano/SRC; `GEOGRAPHY` elipsoide/metros. |
| 50 | **A** | NDVI = (NIR − Vermelho) / (NIR + Vermelho). |
