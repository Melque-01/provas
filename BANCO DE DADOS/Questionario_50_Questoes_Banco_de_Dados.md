# Questionário — Banco de Dados

**Tema:** Geoprocessamento com PostgreSQL e PostGIS
**Base:** Apostila do professor — 2026/2
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar a apostila.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões de código, escreva a consulta SQL de memória; só depois confira a solução.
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

## Parte III — Resposta curta com código (questões 31 a 40)

**31.** Escreva uma consulta SQL que liste o tipo e a área das ocorrências abertas, da maior para a menor.

Resposta: ______________________________________________________________________

**32.** Escreva uma consulta SQL que mostre a área média das ocorrências por situação (aberta ou fechada).

Resposta: ______________________________________________________________________

**33.** Escreva uma consulta SQL que liste as equipes com mais de duas ocorrências. O esperado é a consulta, não os nomes das equipes.

Resposta: ______________________________________________________________________

**34.** Escreva os comandos de uma transação que exclua todas as ocorrências, confira com um `SELECT` e desfaça a operação com `ROLLBACK`.

Resposta: ______________________________________________________________________

**35.** Escreva uma consulta SQL que mostre o nome e as coordenadas (longitude e latitude, em EPSG 4326) de cada nascente.

Resposta: ______________________________________________________________________

**36.** Escreva uma consulta SQL que liste as nascentes que estão dentro de alguma fazenda, com o nome da fazenda.

Resposta: ______________________________________________________________________

**37.** Escreva uma consulta SQL que calcule quantos quilômetros do córrego passam dentro de cada zona.

Resposta: ______________________________________________________________________

**38.** Escreva uma consulta SQL que calcule a área total, em hectares, a até 500 m de alguma nascente, sem contar sobreposições.

Resposta: ______________________________________________________________________

**39.** Escreva uma consulta SQL que conte nascentes por zona, incluindo as zonas que não têm nenhuma.

Resposta: ______________________________________________________________________

**40.** Escreva uma consulta SQL que encontre a fazenda mais próxima de cada nascente usando KNN e `LATERAL`.

Resposta: ______________________________________________________________________

---

## Parte IV — Questões discursivas (questões 41 a 50)

**41.** Um colega mediu a área de um sítio com `ST_Area(geom)` e obteve 0,0000123. O que aconteceu e como corrigir?

Resposta: ______________________________________________________________________

**42.** Explique por que trocar `ST_Distance(a, b) < 200` por `ST_DWithin(a, b, 200)` torna a consulta mais rápida.

Resposta: ______________________________________________________________________

**43.** Uma empresa de aviação quer calcular distâncias entre aeroportos de vários países. Que tipo do PostGIS você recomendaria, e por quê?

Resposta: ______________________________________________________________________

**44.** Explique a diferença entre componente espacial e componente descritiva de um dado geográfico, com um exemplo.

Resposta: ______________________________________________________________________

**45.** Explique o papel do datum e por que bases em SAD69 e SIRGAS 2000 não devem ser misturadas sem conversão.

Resposta: ______________________________________________________________________

**46.** Explique as duas fases do índice espacial (filtro e refinamento) e por que ele acelera as consultas.

Resposta: ______________________________________________________________________

**47.** Explique a diferença entre `INNER JOIN` e `LEFT JOIN` e dê um caso em que o segundo é necessário.

Resposta: ______________________________________________________________________

**48.** Explique o que é uma transação e o papel de `BEGIN`, `COMMIT` e `ROLLBACK`.

Resposta: ______________________________________________________________________

**49.** Explique a diferença entre `GEOMETRY` e `GEOGRAPHY` e indique quando usar cada um.

Resposta: ______________________________________________________________________

**50.** Explique o que é o NDVI, sua fórmula e como interpretar valores acima de 0,6, próximos de zero e negativos.

Resposta: ______________________________________________________________________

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

## Parte III — Resposta curta com código

**31.**
```sql
SELECT tipo, area_ha
FROM ocorrencias
WHERE situacao = 'aberta'
ORDER BY area_ha DESC;
```

**32.**
```sql
SELECT situacao, round(AVG(area_ha), 2) AS media
FROM ocorrencias
GROUP BY situacao;
```

**33.**
```sql
SELECT e.nome, COUNT(*) AS qtd
FROM equipes e
JOIN ocorrencias o ON o.equipe_id = e.id
GROUP BY e.nome
HAVING COUNT(*) > 2;
```

**34.**
```sql
BEGIN;
DELETE FROM ocorrencias;
SELECT COUNT(*) FROM ocorrencias;   -- devolve 0
ROLLBACK;
SELECT COUNT(*) AS apos_rollback FROM ocorrencias;  -- devolve 5
```

**35.**
```sql
SELECT nome,
       round(ST_X(ST_Transform(geom, 4326))::numeric, 4) AS lon,
       round(ST_Y(ST_Transform(geom, 4326))::numeric, 4) AS lat
FROM nascentes
ORDER BY id;
```

**36.**
```sql
SELECT n.nome AS nascente, f.nome AS fazenda
FROM nascentes n
JOIN fazendas f ON ST_Within(n.geom, f.geom);
```

**37.**
```sql
SELECT z.nome,
       round((ST_Length(ST_Intersection(c.geom, z.geom)) / 1000)::numeric, 2) AS km
FROM zonas z
JOIN corregos c ON ST_Intersects(c.geom, z.geom)
ORDER BY km DESC;
```

**38.**
```sql
SELECT round((ST_Area(ST_Union(ST_Buffer(geom, 500))) / 10000)::numeric, 1) AS ha
FROM nascentes;
```

**39.**
```sql
SELECT z.nome AS zona, COUNT(n.id) AS nascentes
FROM zonas z
LEFT JOIN nascentes n ON ST_Contains(z.geom, n.geom)
GROUP BY z.id, z.nome
ORDER BY nascentes DESC, z.nome;
```

**40.**
```sql
SELECT n.nome AS nascente, v.nome AS fazenda,
       round(ST_Distance(n.geom, v.geom)::numeric) AS dist_m
FROM nascentes n
CROSS JOIN LATERAL (
  SELECT f.nome, f.geom
  FROM fazendas f
  ORDER BY n.geom <-> f.geom
  LIMIT 1
) AS v
ORDER BY dist_m DESC, n.nome;
```

## Parte IV — Questões discursivas

**41.**
A geometria está em um SRC geográfico (como 4326 ou 4674), e `ST_Area` devolve graus ao quadrado. Para obter metros quadrados, use `ST_Area(ST_Transform(geom, 31982))` ou `ST_Area(geom::geography)`. Depois, divida por 10.000 para hectares.

**42.**
`ST_Distance` calcula a distância de todos os pares e só depois compara com 200. `ST_DWithin` é um predicado que usa o índice espacial GiST: descarta pelos retângulos envolventes a maior parte dos pares e faz o teste exato apenas nos candidatos.

**43.**
`GEOGRAPHY`. As distâncias são longas, cruzam vários fusos UTM e o cálculo sobre a superfície curva devolve metros. A perda de velocidade é pequena diante do ganho de precisão.

**44.**
A componente espacial responde "onde está" e guarda coordenadas/geometria; a descritiva responde "o que é" e guarda atributos comuns (nome, data, vazão). Em uma nascente, o ponto é a parte espacial e o nome/vazão são a descritiva.

**45.**
O datum posiciona o elipsoide em relação à Terra e define a referência das coordenadas. SAD69 e SIRGAS 2000 usam referências diferentes e podem diferir dezenas de metros. Misturar as bases sem `ST_Transform` desloca os dados no mapa.

**46.**
Na fase de filtro, o índice compara os retângulos envolventes (bounding boxes) e descarta quase tudo de forma barata. Na fase de refinamento, o teste geométrico exato roda apenas nos poucos candidatos. Isso evita comparar todos os pares.

**47.**
`INNER JOIN` devolve apenas linhas com par nas duas tabelas. `LEFT JOIN` mantém todas as linhas da esquerda e preenche a direita com `NULL` quando não há par. Use `LEFT JOIN` para listar equipes sem ocorrências ou clientes sem compras.

**48.**
Transação é uma unidade indivisível de comandos. `BEGIN` inicia; `COMMIT` confirma tudo permanentemente; `ROLLBACK` desfaz tudo desde o `BEGIN`. Se um comando falha no meio, o PostgreSQL recusa os seguintes até que se execute `ROLLBACK`.

**49.**
`GEOMETRY` usa plano cartesiano e a unidade do SRC; é mais rápido, tem todas as funções e é ideal para áreas limitadas em UTM. `GEOGRAPHY` usa o elipsoide, devolve sempre metros, é mais lento e tem menos funções; é ideal para longas distâncias e dados globais.

**50.**
NDVI = (NIR − Vermelho) / (NIR + Vermelho). Acima de 0,6 indica vegetação densa; perto de zero, solo exposto; valores negativos costumam indicar água, nuvem ou sombra. Exemplo: (0,50 − 0,10) / (0,50 + 0,10) = 0,67.
