# Questionário — Banco de Dados

**Tema:** PostGIS e Geoprocessamento (PostgreSQL/PostGIS)  
**Base:** Guia de Estudo — PostGIS e Geoprocessamento (PDF do professor)  
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar o guia.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões de código, escreva a consulta SQL de memória; só depois confira a solução.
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

**1.** O que faz a consulta `SELECT nome, populacao FROM municipios WHERE uf = 'PA' ORDER BY populacao DESC;`?

- **A)** Lista todos os municípios, ordenados por nome.
- **B)** Lista municípios do PA, do mais populoso ao menos.
- **C)** Soma a população de todos os municípios do PA.
- **D)** Atualiza a população dos municípios do PA.

**2.** Por que a consulta `SELECT m.nome, COUNT(e.id) FROM municipios m LEFT JOIN escolas e ON e.municipio_id = m.id GROUP BY m.nome;` usa `LEFT JOIN`?

- **A)** Para apagar municípios que não têm escola.
- **B)** Para somar apenas as escolas com município.
- **C)** Para ordenar os municípios pelo nome em ordem.
- **D)** Para manter municípios sem escola, com contagem zero.

**3.** Qual cláusula filtra grupos depois de um `GROUP BY`?

- **A)** `HAVING`, porque filtra grupos após a agregação.
- **B)** `WHERE`, porque filtra as linhas antes da agregação.
- **C)** `ORDER BY`, porque ordena os grupos já calculados.
- **D)** `LIMIT`, porque corta a quantidade de grupos.

**4.** O que faz `INSERT INTO municipios (nome, uf) VALUES ('Belém', 'PA');`?

- **A)** Atualiza o nome e a UF de um município.
- **B)** Cria a tabela municipios com duas colunas.
- **C)** Insere um município com nome e UF informados.
- **D)** Remove o município chamado Belém do banco.

**5.** Qual é o risco de `UPDATE municipios SET populacao = 270000;` sem `WHERE`?

- **A)** Atualiza apenas o município de id 270000.
- **B)** Apaga todos os registros da tabela municipios.
- **C)** Atualiza todos os registros, pois falta o WHERE.
- **D)** Cria uma nova coluna chamada populacao.

**6.** O que faz `DELETE FROM escolas WHERE id = 10;`?

- **A)** Apaga somente a escola cujo id é 10.
- **B)** Apaga todas as escolas da tabela.
- **C)** Atualiza o id 10 para outro valor.
- **D)** Cria uma nova escola com o id 10.

**7.** Em `CREATE TABLE escolas (id SERIAL PRIMARY KEY, geom GEOMETRY(Point, 4326));`, o que a coluna `geom` define?

- **A)** Polígono com SRID 31982 e índice GiST.
- **B)** Ponto com SRID 4326 e tipo restrito pelo banco.
- **C)** Texto livre que guarda coordenadas em graus.
- **D)** Raster com resolução de 4326 metros.

**8.** Para que serve `CREATE INDEX idx_escolas_geom ON escolas USING GIST (geom);`?

- **A)** Criar uma chave primária na coluna geom.
- **B)** Converter a coluna geom para o tipo raster.
- **C)** Apagar o índice antigo da coluna geom.
- **D)** Criar índice espacial GiST na coluna geom.

**9.** O que faz `INSERT INTO escolas (nome, geom) VALUES ('EM X', ST_SetSRID(ST_MakePoint(-49.9, -6.07), 4326));`?

- **A)** Insere escola com polígono em UTM 22S.
- **B)** Atualiza a geometria de uma escola existente.
- **C)** Calcula a distância entre duas escolas.
- **D)** Insere escola com ponto em lon/lat e SRID 4326.

**10.** Qual é a diferença entre `ST_SetSRID(geom, 4674)` e `ST_Transform(geom, 4674)`?

- **A)** SetSRID recalcula; Transform apenas rotula o SRC.
- **B)** SetSRID rotula; Transform recalcula as coordenadas.
- **C)** Ambos recalculam as coordenadas para o novo SRC.
- **D)** Ambos apagam a geometria original do banco.

**11.** Por que medir área com `ST_Area(ST_Transform(geom, 31982))`?

- **A)** Para converter a área diretamente em hectares.
- **B)** Para criar um buffer de 31982 metros.
- **C)** Para medir área em metros, pois 4326 usa graus.
- **D)** Para apagar a geometria original em 4326.

**12.** Por que preferir `ST_DWithin(a, b, 100)` a `ST_Distance(a, b) < 100`?

- **A)** DWithin usa índice; Distance compara sem índice.
- **B)** Distance usa o índice; DWithin calcula a área.
- **C)** Ambos usam o índice e retornam a mesma coisa.
- **D)** DWithin só funciona com geometrias em graus.

**13.** O que `ST_Contains(b.geom, e.geom)` testa?

- **A)** Se o bairro contém a geometria da escola.
- **B)** Se a escola contém o bairro inteiro.
- **C)** Se as duas geometrias se tocam na borda.
- **D)** Se a distância entre elas é menor que 100.

**14.** O que faz `ORDER BY e.geom <-> h.geom LIMIT 1`?

- **A)** Ordena pelo nome e pega o primeiro hospital.
- **B)** Ordena pela distância e pega o vizinho mais próximo.
- **C)** Calcula a área entre a escola e o hospital.
- **D)** Cria um buffer de 1 metro ao redor da escola.

**15.** O que faz `SELECT uf, ST_Union(geom) FROM municipios GROUP BY uf;`?

- **A)** Separa cada município em uma nova linha.
- **B)** Calcula a área de cada município por UF.
- **C)** Cria um índice GiST para cada UF.
- **D)** Dissolve os municípios de cada UF em uma geometria.

**16.** O que `ST_Intersection(u.geom, m.geom)` produz quando usado com `ST_Intersects`?

- **A)** A união de todos os municípios do estado.
- **B)** A distância entre o uso do solo e a cidade.
- **C)** A parte do uso do solo dentro do município.
- **D)** O centroide de cada município analisado.

**17.** Para que servem `ST_AsText(geom)`, `ST_X(geom)` e `ST_Y(geom)`?

- **A)** Criar pontos e definir o SRID da geometria.
- **B)** Calcular área, distância e perímetro do dado.
- **C)** Ler a geometria em texto e obter longitude/latitude.
- **D)** Criar índices espaciais e otimizar consultas.

**18.** O que `CREATE EXTENSION postgis;` faz?

- **A)** Cria uma tabela chamada postgis com geometrias.
- **B)** Ativa os tipos e funções espaciais no banco atual.
- **C)** Instala o PostgreSQL no servidor da aplicação.
- **D)** Cria automaticamente um índice GiST global.

**19.** Por que um JOIN pode dar erro de "mixed SRID"?

- **A)** As geometrias estão em SRCs diferentes sem conversão.
- **B)** As tabelas não possuem chave primária definida.
- **C)** O índice GiST foi criado com a coluna errada.
- **D)** O banco está sem a extensão postgis instalada.

**20.** O que significam os códigos EPSG 31982 e 4326?

- **A)** 31982 é graus; 4326 é UTM 22S em metros.
- **B)** Ambos são geográficos e usam latitude/longitude.
- **C)** Ambos são projetados e usam metros lineares.
- **D)** 31982 é UTM 22S em metros; 4326 é graus.

---

## Parte II — Verdadeiro ou falso (questões 21 a 30)

**21.** `GEOGRAPHY` retorna as medidas em graus, mesmo com coordenadas em graus. **( ) V ( ) F**

**22.** No WKT, o `POINT(-49.90 -6.07)` traz primeiro a longitude e depois a latitude. **( ) V ( ) F**

**23.** Polígonos em WKT usam parênteses duplos e fecham no primeiro ponto. **( ) V ( ) F**

**24.** `GEOMETRY` é mais rápido e tem mais funções que `GEOGRAPHY`. **( ) V ( ) F**

**25.** O banco relacional evita redundância com normalização e chaves. **( ) V ( ) F**

**26.** `UPDATE` e `DELETE` podem ser executados sem `WHERE`, sem risco. **( ) V ( ) F**

**27.** O `LEFT JOIN` descarta as linhas da esquerda sem correspondência. **( ) V ( ) F**

**28.** Os índices B-tree são os usados para colunas espaciais. **( ) V ( ) F**

**29.** O comando `\dt` do psql lista as tabelas do banco conectado. **( ) V ( ) F**

**30.** `ST_DWithin` consegue usar o índice espacial; `ST_Distance(a,b) < d` não. **( ) V ( ) F**

---

## Parte III — Resposta curta com código (questões 31 a 40)

**31.** Escreva uma consulta que liste `nome` e `populacao` dos municípios de `uf = 'PA'`, do mais populoso para o menos.

Resposta: ______________________________________________________________________

**32.** Escreva uma consulta que conte as escolas por município, incluindo municípios sem escola (contagem zero).

Resposta: ______________________________________________________________________

**33.** Escreva uma consulta que liste os bairros com mais de 5 escolas.

Resposta: ______________________________________________________________________

**34.** Escreva o `INSERT` do município 'Canaã dos Carajás', UF 'PA', população 38000.

Resposta: ______________________________________________________________________

**35.** Escreva o `UPDATE` que muda a população do município de `id = 1` para 270000.

Resposta: ______________________________________________________________________

**36.** Escreva o `DELETE` da escola de `id = 10`.

Resposta: ______________________________________________________________________

**37.** Escreva o `CREATE TABLE` da tabela `postos` (id, nome, geom ponto em EPSG 4674) e o índice espacial GiST.

Resposta: ______________________________________________________________________

**38.** Escreva o `INSERT` do 'Posto Centro' em longitude -49.90 e latitude -6.07, SRID 4674.

Resposta: ______________________________________________________________________

**39.** Escreva uma consulta que calcule a distância em metros entre o posto de `id = 1` (EPSG 4674) e a escola de `id = 1` (EPSG 4326).

Resposta: ______________________________________________________________________

**40.** Escreva uma consulta que calcule a área de cada bairro em hectares, sem erro de unidade.

Resposta: ______________________________________________________________________

---

## Parte IV — Questões discursivas com código (questões 41 a 50)

**41.** Explique a diferença entre `WHERE` e `HAVING`, com um exemplo de consulta para cada.

Resposta: ______________________________________________________________________

**42.** Explique `INNER JOIN` e `LEFT JOIN` na contagem de escolas por município, incluindo municípios com zero.

Resposta: ______________________________________________________________________

**43.** Explique `ST_SetSRID` e `ST_Transform`, com um exemplo de quando usar cada um.

Resposta: ______________________________________________________________________

**44.** Por que medir área ou distância em geometria 4326 dá resultado em graus? Como corrigir?

Resposta: ______________________________________________________________________

**45.** Explique `ST_DWithin` e `ST_Distance`, e por que o primeiro usa o índice.

Resposta: ______________________________________________________________________

**46.** Explique `ST_Contains`, `ST_Within`, `ST_Intersects` e `ST_Touches`, com exemplos.

Resposta: ______________________________________________________________________

**47.** Explique a consulta de vizinho mais próximo com `ORDER BY geom <-> geom LIMIT 1` e `LATERAL`.

Resposta: ______________________________________________________________________

**48.** Explique as duas etapas do índice espacial e compare GiST com BRIN.

Resposta: ______________________________________________________________________

**49.** Explique `ST_Union`, `ST_Intersection` e `ST_Difference`, com um caso de uso para cada.

Resposta: ______________________________________________________________________

**50.** Mostre o processo completo para criar uma tabela espacial, inserir um ponto, criar o índice GiST e atualizar as estatísticas.

Resposta: ______________________________________________________________________

---
---

# Gabarito e critérios de correção

> **Atenção:** não leia esta parte antes de responder. Use o gabarito para corrigir e voltar ao guia nos pontos em que errar.

## Parte I — Múltipla escolha

| Questão | Resposta | Comentário curto |
|---|---|---|
| 1 | **B** | `WHERE` filtra PA; `ORDER BY populacao DESC` ordena. |
| 2 | **D** | `LEFT JOIN` mantém a esquerda, com `COUNT(e.id) = 0`. |
| 3 | **A** | `HAVING` filtra grupos; `WHERE` filtra linhas. |
| 4 | **C** | `INSERT ... VALUES` insere uma linha. |
| 5 | **C** | Sem `WHERE`, o `UPDATE` atinge todos os registros. |
| 6 | **A** | `DELETE ... WHERE id = 10` apaga só aquela linha. |
| 7 | **B** | `GEOMETRY(Point, 4326)` restringe tipo e SRID. |
| 8 | **D** | `USING GIST (geom)` cria o índice espacial. |
| 9 | **D** | `ST_MakePoint(lon, lat)` + `ST_SetSRID(..., 4326)`. |
| 10 | **B** | SetSRID rotula; Transform recalcula coordenadas. |
| 11 | **C** | 4326 está em graus; 31982 está em metros. |
| 12 | **A** | `ST_DWithin` usa o índice; `ST_Distance < d` não. |
| 13 | **A** | `ST_Contains(A, B)` = A contém B inteiro. |
| 14 | **B** | `<->` é KNN: ordena por distância usando índice. |
| 15 | **D** | `ST_Union` como agregação dissolve por grupo. |
| 16 | **C** | `ST_Intersection` recorta a parte que se sobrepõe. |
| 17 | **C** | `ST_AsText` lê WKT; `ST_X`/`ST_Y` leem lon/lat. |
| 18 | **B** | A extensão adiciona tipos e funções espaciais. |
| 19 | **A** | SRCs diferentes exigem `ST_Transform` antes do JOIN. |
| 20 | **D** | 31982 = UTM 22S (metros); 4326 = WGS84 (graus). |

## Parte II — Verdadeiro ou falso

| Questão | Resposta | Correção |
|---|---|---|
| 21 | **F** | `GEOGRAPHY` retorna metros, mesmo com coordenadas em graus. |
| 22 | **V** | Primeiro longitude (X), depois latitude (Y). |
| 23 | **V** | Parênteses duplos e fechamento no primeiro ponto. |
| 24 | **V** | `GEOMETRY` é mais rápido e tem mais funções. |
| 25 | **V** | Normalização + chaves evitam repetição. |
| 26 | **F** | `UPDATE` e `DELETE` exigem `WHERE` cuidadoso. |
| 27 | **F** | `LEFT JOIN` mantém as linhas da esquerda (contagem zero). |
| 28 | **F** | Colunas espaciais usam índice GiST. |
| 29 | **V** | `\dt` lista tabelas; `\d` descreve. |
| 30 | **V** | `ST_DWithin` usa o índice; a comparação com `ST_Distance` não. |

## Parte III — Resposta curta com código

**31.**
```sql
SELECT nome, populacao
FROM municipios
WHERE uf = 'PA'
ORDER BY populacao DESC;
```

**32.**
```sql
SELECT m.nome, COUNT(e.id) AS qtd_escolas
FROM municipios m
LEFT JOIN escolas e ON e.municipio_id = m.id
GROUP BY m.nome
ORDER BY qtd_escolas DESC;
```

**33.**
```sql
SELECT b.nome, COUNT(e.id) AS qtd
FROM bairros b
JOIN escolas e ON ST_Contains(b.geom, e.geom)
GROUP BY b.nome
HAVING COUNT(e.id) > 5
ORDER BY qtd DESC;
```

**34.**
```sql
INSERT INTO municipios (nome, uf, populacao)
VALUES ('Canaã dos Carajás', 'PA', 38000);
```

**35.**
```sql
UPDATE municipios
SET populacao = 270000
WHERE id = 1;
```

**36.**
```sql
DELETE FROM escolas WHERE id = 10;
```

**37.**
```sql
CREATE TABLE postos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  geom GEOMETRY(Point, 4674)
);

CREATE INDEX idx_postos_geom ON postos USING GIST (geom);
```

**38.**
```sql
INSERT INTO postos (nome, geom)
VALUES ('Posto Centro',
  ST_SetSRID(ST_MakePoint(-49.90, -6.07), 4674));
```

**39.**
```sql
SELECT ST_Distance(
  p.geom::geography,
  ST_Transform(e.geom, 4674)::geography
) AS dist_m
FROM postos p, escolas e
WHERE p.id = 1 AND e.id = 1;
```

**40.**
```sql
SELECT nome,
  ST_Area(ST_Transform(geom, 31982)) / 10000.0 AS area_ha
FROM bairros;
```

## Parte IV — Questões discursivas com código

**41.** `WHERE` filtra linhas antes do agrupamento; `HAVING` filtra grupos depois do `GROUP BY`. Exemplo com `WHERE`: `SELECT * FROM escolas WHERE municipio_id = 1;`. Exemplo com `HAVING`: `SELECT municipio_id, COUNT(*) FROM escolas GROUP BY municipio_id HAVING COUNT(*) > 5;`.

**42.** `INNER JOIN` só mantém municípios que têm pelo menos uma escola; `LEFT JOIN` mantém todos os municípios da esquerda e usa `COUNT(e.id)` para dar zero aos que não têm escola. Exemplo: `SELECT m.nome, COUNT(e.id) FROM municipios m LEFT JOIN escolas e ON e.municipio_id = m.id GROUP BY m.nome;`.

**43.** `ST_SetSRID(geom, srid)` apenas rotula o SRC, sem mover coordenadas; use quando o dado veio sem SRC (`ST_SRID = 0`) e você sabe qual é. `ST_Transform(geom, srid)` recalcula as coordenadas de um SRC para outro; use para reprojetar antes de medir. Exemplo: `ST_Transform(geom, 31982)` para medir em metros.

**44.** Em 4326 as coordenadas estão em graus; `ST_Area` e `ST_Distance` retornam graus (ou graus quadrados), o que não tem sentido físico. Corrija reprojetando para um SRC métrico, como 31982/31983/31984, ou usando `::geography` para distância em metros. Exemplo: `ST_Area(ST_Transform(geom, 31982))`.

**45.** `ST_DWithin(a, b, d)` testa se a distância é menor ou igual a `d` e consegue usar o índice espacial. `ST_Distance(a, b) < d` calcula a distância de cada par e não usa o índice. Por isso, para busca por proximidade, prefira `ST_DWithin`; para exibir a distância exata, use `ST_Distance`.

**46.** `ST_Contains(A, B)`: A contém B inteiro. `ST_Within(A, B)`: A está dentro de B (inverso). `ST_Intersects`: tocam ou se sobrepõem de qualquer forma. `ST_Touches`: só se tocam na borda, sem sobreposição. Exemplos: ponto dentro do bairro (`ST_Contains(b.geom, p.geom)`), escola dentro do município (`ST_Within(e.geom, m.geom)`), lotes que cruzam o rio (`ST_Intersects`).

**47.** `ORDER BY e.geom <-> h.geom LIMIT 1` ordena os hospitais pela distância à escola usando o operador KNN e pega o mais próximo. O `CROSS JOIN LATERAL` repete essa busca para cada escola, permitindo retornar o vizinho mais próximo de cada uma. Exemplo: `SELECT e.nome, h.nome FROM escolas e CROSS JOIN LATERAL (SELECT h.* FROM hospitais h ORDER BY e.geom <-> h.geom LIMIT 1) h;`.

**48.** O índice espacial funciona em duas etapas: (1) filtro pelos retângulos envolventes (bounding boxes), descartando quase tudo de forma barata; (2) refinamento com o teste geométrico exato nos poucos candidatos. GiST tem alta precisão por linha, índice grande, construção cara e bom desempenho em escritas; é o uso geral e suporta KNN. BRIN é aproximado por bloco, minúsculo e barato, mas exige ordem espacial no disco; serve para tabelas gigantescas, estáticas e ordenadas.

**49.** `ST_Union` junta geometrias (dissolver municípios por UF: `SELECT uf, ST_Union(geom) FROM municipios GROUP BY uf;`). `ST_Intersection` retorna a parte comum (recortar uso do solo pelo município). `ST_Difference` retorna o que está em A e não está em B (município menos buffer dos rios). Sempre use geometrias no mesmo SRC e, para medir, em SRC métrico.

**50.** Processo: `CREATE EXTENSION postgis;`; criar a tabela com `geom GEOMETRY(Point, 4674)`; inserir com `ST_SetSRID(ST_MakePoint(lon, lat), 4674)`; criar índice `CREATE INDEX ... ON postos USING GIST (geom);`; rodar `VACUUM ANALYZE postos;`; conferir com `EXPLAIN ANALYZE` se a consulta usa `Index Scan`.

---

**Fim do questionário.**
