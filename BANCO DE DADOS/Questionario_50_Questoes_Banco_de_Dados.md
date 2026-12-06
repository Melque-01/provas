# Questionário — Banco de Dados

**Tema:** PostGIS e Geoprocessamento (PostgreSQL/PostGIS)  
**Base:** Guia de Estudo — PostGIS e Geoprocessamento (PDF do professor)  
**Quantidade:** 50 questões  
**Tempo sugerido:** 90 minutos

## Como usar

1. Responda sem consultar o guia.
2. Marque as alternativas e o V/F diretamente no documento.
3. Nas questões curtas e discursivas, escreva com suas próprias palavras e escreva o SQL de memória quando pedido.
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

**1.** Quais são as duas componentes de todo dado geográfico?

- **A)** Matricial, com células; e vetorial, com feições.
- **B)** Espacial, com coordenadas; e descritiva, com atributos.
- **C)** Temporal, com revisita; e espectral, com bandas.
- **D)** Radiométrica, em bits; e espacial, em metros.

**2.** Quais são os 5 componentes de um SIG?

- **A)** Aquisição, armazenamento, análise, publicação e consumo.
- **B)** Consultas, proximidade, overlay, álgebra e redes.
- **C)** Localização, condição, tendência, padrão e modelagem.
- **D)** Dados, software, hardware, métodos e pessoas.

**3.** O que é o CGIS de Roger Tomlinson?

- **A)** O primeiro SIG, dos anos 1960; Tomlinson é o "pai do SIG".
- **B)** O software comercial mais usado nos anos 2000 atualmente.
- **C)** O método de análise criado por John Snow em 1854.
- **D)** O padrão aberto usado pelo software QGIS na web.

**4.** Qual é a unidade básica do modelo matricial (raster)?

- **A)** O ponto, com coordenadas e atributos na tabela.
- **B)** A linha, com vértices e medições topológicas.
- **C)** A célula (pixel), com um valor por banda.
- **D)** O polígono, com limites precisos e rica tabela.

**5.** Qual dado é mais adequado ao modelo vetorial?

- **A)** Imagens de satélite com várias bandas espectrais.
- **B)** MDE com altitude em cada célula do terreno.
- **C)** Lotes, ruas e rios, com limites e atributos precisos.
- **D)** Superfície contínua com valores célula a célula.

**6.** Qual datum é o oficial do Brasil desde 2005?

- **A)** SIRGAS 2000.
- **B)** WGS 84.
- **C)** SAD 69.
- **D)** Córrego Alegre.

**7.** Quantos fusos tem o UTM e qual é o fator de escala no meridiano central?

- **A)** 60 fusos de 15°; fator de escala 1,0000.
- **B)** 60 fusos de 6°; fator de escala 0,9996.
- **C)** 30 fusos de 6°; fator de escala 0,9999.
- **D)** 120 fusos de 6°; fator de escala 0,9990.

**8.** Quais EPSG correspondem a SIRGAS 2000 em graus e em UTM 22S?

- **A)** 4326 e 3857.
- **B)** 4618 e 31983.
- **C)** 4674 e 31984.
- **D)** 4674 e 31982.

**9.** Qual é o papel do EPSG 3857 na prática?

- **A)** Projeção métrica local para medir áreas e distâncias.
- **B)** Projeção equivalente para medir áreas nacionais inteiras.
- **C)** Sistema de coordenadas geográficas em graus decimais.
- **D)** Projeção web para exibir fundo de mapa online.

**10.** O que `ST_SetSRID` faz em uma geometria?

- **A)** Recalcula as coordenadas para outro SRC diferente.
- **B)** Apenas rotula o SRC, sem mover as coordenadas.
- **C)** Corrige geometrias inválidas do dado carregado.
- **D)** Converte o WKT para o binário WKB interno.

**11.** Qual função recalcula coordenadas entre SRCs?

- **A)** `ST_SetSRID(geom, srid)`.
- **B)** `ST_MakeValid(geom)`.
- **C)** `ST_Transform(geom, srid)`.
- **D)** `ST_AsText(geom)`.

**12.** O que `ST_DWithin(a, b, d)` testa?

- **A)** Se a distância entre a e b é menor ou igual a d.
- **B)** Se a contém inteiramente o objeto b.
- **C)** Se a e b se tocam apenas na borda.
- **D)** Se a interseção entre a e b gera área.

**13.** O que `ST_Contains(a, b)` afirma sobre b?

- **A)** Que a contém inteiramente o objeto b.
- **B)** Que b está inteiramente dentro de a.
- **C)** Que a e b se tocam apenas na borda.
- **D)** Que a interseção entre eles é vazia.

**14.** Por que preferir `ST_DWithin(a, b, d)` a `ST_Distance(a, b) < d`?

- **A)** Porque `ST_Distance` retorna área, não distância.
- **B)** Porque `ST_DWithin` usa o índice espacial.
- **C)** Porque `ST_DWithin` ignora o SRC da coluna.
- **D)** Porque `ST_Distance` só funciona com dados raster.

**15.** O que o índice GiST faz na primeira etapa de uma consulta?

- **A)** Executa o teste geométrico exato em todos os objetos.
- **B)** Ordena os registros por proximidade física no disco.
- **C)** Recalcula as coordenadas antes de comparar dados.
- **D)** Compara os retângulos envolventes e descarta quase tudo.

**16.** O que a segunda etapa do índice espacial faz?

- **A)** Compara os retângulos envolventes de cada linha.
- **B)** Recria o índice do zero após `VACUUM ANALYZE`.
- **C)** Roda o teste geométrico exato nos poucos candidatos.
- **D)** Converte as geometrias para o tipo `GEOGRAPHY`.

**17.** Quando o BRIN é melhor que o GiST?

- **A)** Em tabelas pequenas, dinâmicas e sem ordem espacial.
- **B)** Em consultas frequentes de vizinho mais próximo.
- **C)** Em tabelas gigantescas, estáticas e ordenadas no disco.
- **D)** Em dados dinâmicos com escritas intensas por dia.

**18.** O que a geração "Corporativo" do SIG introduz?

- **A)** Análises locais apenas em desktops individuais.
- **B)** Um banco central multiusuário, fonte da verdade.
- **C)** Serviços web com WMS, WFS e tiles.
- **D)** Catálogo massivo em nuvem com APIs.

**19.** Qual resolução mede o tamanho do pixel no terreno?

- **A)** A resolução espacial.
- **B)** A resolução espectral.
- **C)** A resolução temporal.
- **D)** A resolução radiométrica.

**20.** Qual fórmula define o NDVI?

- **A)** `(Verde − NIR) / (Verde + NIR)`.
- **B)** `(NIR − Vermelho) / (NIR + Vermelho + L)`.
- **C)** `(NIR + Vermelho) / (NIR − Vermelho)`.
- **D)** `(NIR − Vermelho) / (NIR + Vermelho)`.

---

## Parte II — Verdadeiro ou falso (questões 21 a 30)

**21.** A localização e a condição são duas das cinco perguntas que um SIG responde. **( ) V ( ) F**

**22.** No WKT, o `POINT(-49.90 -6.07)` traz primeiro a latitude e depois a longitude. **( ) V ( ) F**

**23.** Polígonos em WKT usam parênteses duplos e fecham no primeiro ponto. **( ) V ( ) F**

**24.** `GEOGRAPHY` retorna as medidas em graus, mesmo com coordenadas em graus. **( ) V ( ) F**

**25.** `GEOMETRY` é mais rápido e tem mais funções que `GEOGRAPHY`. **( ) V ( ) F**

**26.** O banco relacional evita redundância com normalização e chaves. **( ) V ( ) F**

**27.** `UPDATE` e `DELETE` podem ser executados sem `WHERE`, sem risco. **( ) V ( ) F**

**28.** O `LEFT JOIN` descarta as linhas da esquerda sem correspondência. **( ) V ( ) F**

**29.** Os índices B-tree são os usados para colunas espaciais. **( ) V ( ) F**

**30.** O comando `\dt` do psql lista as tabelas do banco conectado. **( ) V ( ) F**

---

## Parte III — Resposta curta (questões 31 a 40)

**31.** Cite os 5 componentes de um SIG e o mais importante deles.

Resposta: ______________________________________________________________________

**32.** Diferencie modelo vetorial e modelo matricial (raster).

Resposta: ______________________________________________________________________

**33.** O que é topologia e por que ela é importante?

Resposta: ______________________________________________________________________

**34.** Cite as 3 regras sobre códigos EPSG.

Resposta: ______________________________________________________________________

**35.** Diferencie `ST_SetSRID` de `ST_Transform`, com quando usar cada uma.

Resposta: ______________________________________________________________________

**36.** Cite os grupos de funções `ST_*` e um exemplo de cada.

Resposta: ______________________________________________________________________

**37.** Diferencie índice GiST e índice BRIN.

Resposta: ______________________________________________________________________

**38.** Como criar e popular uma tabela espacial a partir de um CSV com lon/lat?

Resposta: ______________________________________________________________________

**39.** O que são as 4 resoluções de uma imagem de satélite?

Resposta: ______________________________________________________________________

**40.** Cite 5 erros clássicos em SQL/PostGIS.

Resposta: ______________________________________________________________________

---

## Parte IV — Questões discursivas (questões 41 a 50)

**41.** Explique geoprocessamento, SIG e cartografia, e as duas componentes do dado geográfico.

Resposta: ______________________________________________________________________

**42.** Compare vetorial × raster em unidade, uso, atributos e precisão, com exemplos.

Resposta: ______________________________________________________________________

**43.** Explique datum, coordenadas geográficas e UTM (fusos, falsos Leste/Norte, Brasil).

Resposta: ______________________________________________________________________

**44.** Explique o ciclo de índice espacial (filtro + refinamento) e GiST × BRIN. Inclua a dica de `ST_DWithin`.

Resposta: ______________________________________________________________________

**45.** Explique os 9 casos de análise espacial em SQL, com a função principal de cada um.

Resposta: ______________________________________________________________________

**46.** Explique o projeto integrador: a pergunta e as 5 etapas do dado à decisão.

Resposta: ______________________________________________________________________

**47.** Explique as 4 gerações do SIG corporativo e a arquitetura em camadas.

Resposta: ______________________________________________________________________

**48.** Explique o ACID e por que usar banco relacional em vez de planilha.

Resposta: ______________________________________________________________________

**49.** Explique os recursos avançados de administração: views, índices, roles, backup, manutenção e psql.

Resposta: ______________________________________________________________________

**50.** Explique NDVI, NDWI e SAVI, e como calcular o NDVI médio por talhão em SQL.

Resposta: ______________________________________________________________________

---
---

# Gabarito e critérios de correção

> **Atenção:** não leia esta parte antes de responder. Use o gabarito para corrigir e voltar ao guia nos pontos em que errar.

## Parte I — Múltipla escolha

| Questão | Resposta | Comentário curto |
|---|---|---|
| 1 | **B** | Espacial (onde?) + descritiva (o quê?). |
| 2 | **D** | Pessoas é o componente mais importante. |
| 3 | **A** | Anos 1960; primeiro SIG. |
| 4 | **C** | Célula com um valor por banda. |
| 5 | **C** | Feições discretas e limites precisos. |
| 6 | **A** | SIRGAS 2000 é o oficial desde 2005. |
| 7 | **B** | 60 fusos de 6°; 0,9996 no meridiano central. |
| 8 | **D** | 4674 (graus) e 31982 (UTM 22S). |
| 9 | **D** | 3857 é o pseudo-Mercator dos mapas web. |
| 10 | **B** | `ST_SetSRID` rotula; não move coordenadas. |
| 11 | **C** | `ST_Transform` recalcula as coordenadas. |
| 12 | **A** | Distância menor ou igual a d. |
| 13 | **A** | A contém B inteiro (o inverso é `ST_Within`). |
| 14 | **B** | `ST_DWithin` usa o índice; `ST_Distance < d` não. |
| 15 | **D** | Filtro barato por retângulos envolventes. |
| 16 | **C** | Refinamento: teste exato nos candidatos. |
| 17 | **C** | BRIN: dados enormes, estáticos e ordenados. |
| 18 | **B** | Banco central multiusuário, fonte da verdade. |
| 19 | **A** | Espacial = tamanho do pixel no terreno. |
| 20 | **D** | NDVI = (NIR − Vermelho) / (NIR + Vermelho). |

## Parte II — Verdadeiro ou falso

| Questão | Resposta | Correção |
|---|---|---|
| 21 | **V** | Localização, condição, tendência, padrão e modelagem. |
| 22 | **F** | Vem primeiro a longitude (X), depois a latitude (Y). |
| 23 | **V** | Parênteses duplos e fechamento no primeiro ponto. |
| 24 | **F** | `GEOGRAPHY` retorna metros, mesmo com coordenadas em graus. |
| 25 | **V** | `GEOMETRY` é mais rápido e tem mais funções. |
| 26 | **V** | Normalização + chaves evitam repetição. |
| 27 | **F** | `UPDATE` e `DELETE` exigem `WHERE` cuidadoso. |
| 28 | **F** | `LEFT JOIN` mantém as linhas da esquerda (contagem zero). |
| 29 | **F** | Colunas espaciais usam índice GiST. |
| 30 | **V** | `\dt` lista tabelas; `\d` descreve. |

## Parte III — Resposta curta

**31.** Dados, software, hardware, métodos e pessoas; o componente mais importante são as pessoas.

**32.** Vetorial: unidade ponto, linha ou polígono; melhor para feições discretas e limites precisos; atributos ricos em tabela vinculada; precisão vem da escala de digitalização. Matricial: unidade célula (pixel); melhor para fenômenos contínuos e superfícies; um valor por célula (por banda); precisão vem da resolução da célula.

**33.** Topologia é conectividade, adjacência e continência; evita sobreposições e vazios (*slivers*), garantindo a qualidade das relações entre feições.

**34.** (1) Todo dado precisa de SRC definido e correto; (2) para cruzar camadas, use o mesmo SRC (se diferir, reprojete com `ST_Transform`); (3) para medir, use sistema projetado em metros (área/distância em graus não tem sentido físico).

**35.** `ST_SetSRID(geom, srid)` apenas rotula, sem mover coordenadas; usar quando o dado veio sem SRC (`ST_SRID = 0`) mas você sabe qual é. `ST_Transform(geom, srid)` recalcula as coordenadas de um SRC para outro; usar para reprojetar, por exemplo para UTM antes de medir.

**36.** Medir (`ST_Area`, `ST_Length`, `ST_Distance`); relacionar/predicados (`ST_Intersects`, `ST_Contains`, `ST_Within`, `ST_Touches`, `ST_DWithin`); processar (`ST_Buffer`, `ST_Intersection`, `ST_Union`, `ST_Difference`, `ST_Centroid`); construir (`ST_MakePoint`, `ST_GeomFromText`, `ST_SetSRID`); exportar (`ST_AsText`, `ST_AsGeoJSON`, `ST_X`, `ST_Y`); reprojetar (`ST_Transform`); validar (`ST_IsValid`, `ST_IsValidReason`, `ST_MakeValid`).

**37.** GiST: filtro de alta precisão por linha, índice grande, construção cara, ótimo em escritas frequentes, suporta vizinho mais próximo (`<->`); uso geral. BRIN: filtro aproximado por bloco, índice minúsculo, custo muito baixo, aceitável em escritas, exige ordem espacial no disco; ideal para bilhões de pontos estáticos e ordenados.

**38.** Criar a tabela com colunas `lon`, `lat` e `geom GEOMETRY(Point,4326)`; carregar com `\copy ... FROM 'arquivo.csv' CSV HEADER`; preencher com `UPDATE ... SET geom = ST_SetSRID(ST_MakePoint(lon, lat), 4326)`; criar índice `USING GIST (geom)`; rodar `VACUUM ANALYZE`.

**39.** Espacial (tamanho do pixel no terreno), espectral (número e largura das bandas), temporal (frequência de revisita) e radiométrica (níveis de brilho, em bits).

**40.** Medir em graus (4326 sem reprojetar); misturar SRIDs no mesmo JOIN; confundir `ST_SetSRID` com `ST_Transform`; inverter lon/lat no `ST_MakePoint`; usar `ST_Distance < d` em vez de `ST_DWithin`; usar INNER JOIN onde precisava de LEFT JOIN; UPDATE/DELETE sem WHERE; esquecer GROUP BY; esquecer índice GiST e VACUUM ANALYZE; esquecer `CREATE EXTENSION postgis`.

## Parte IV — Questões discursivas

**41.** Geoprocessamento é o conjunto de conceitos, técnicas e ferramentas para coletar, armazenar, processar, analisar e representar dados associados a uma posição na Terra. O SIG (GIS) é o sistema que operacionaliza isso (QGIS, ArcGIS, PostGIS). Cartografia é a ciência/arte de representar a Terra em mapas. Todo dado geográfico tem duas componentes: espacial (onde? coordenadas e geometria) e descritiva (o quê? atributos).

**42.** Vetorial: unidade básica ponto, linha ou polígono; melhor para feições discretas e limites precisos (lotes, ruas, rios); atributos ricos em tabela vinculada; precisão vem da escala de digitalização. Matricial: unidade básica célula (pixel); melhor para fenômenos contínuos e superfícies (imagens de satélite, MDE); um valor por célula, por banda; precisão vem da resolução da célula.

**43.** Datum define o elipsoide e a posição do sistema de referência: SIRGAS 2000 é o oficial no Brasil desde 2005; WGS84 (GPS e web) equivale na prática, com diferença menor que 1 m; SAD69 e Córrego Alegre são antigos, com diferenças de dezenas de metros. Coordenadas geográficas são latitude e longitude em graus; no Brasil, em geral ambas negativas; servem para localizar, não para medir. UTM tem 60 fusos de 6°, é conforme e em metros; falso Leste 500.000 m; falso Norte 10.000.000 m no Hemisfério Sul; no Brasil, fusos 18 a 25 (22, 23 e 24 cobrem a maior parte); fator de escala 0,9996 no meridiano central.

**44.** O índice funciona em duas etapas: (1) filtro, comparando os retângulos envolventes (bounding box) e descartando quase tudo de forma barata; (2) refinamento, rodando o teste geométrico exato só nos poucos candidatos. Princípio: filtrar barato, processar caro. GiST tem filtro de alta precisão por linha, índice grande, construção cara, funciona bem com escritas e suporta KNN (`<->`); é o uso geral. BRIN é aproximado por bloco, índice minúsculo e de custo muito baixo, exige ordem espacial no disco e serve para bilhões de pontos estáticos e ordenados. Para distância até d, use `ST_DWithin(a, b, d)`, que usa o índice, em vez de `ST_Distance(a, b) < d`.

**45.** (1) Contagem por região: `LEFT JOIN ... ON ST_Contains(...) GROUP BY`, mantendo contagem zero; (2) vizinho mais próximo: `ORDER BY geom <-> geom LIMIT 1` com `CROSS JOIN LATERAL`, KNN pelo índice; (3) faixa de influência: `ST_DWithin` com geometrias em metros; (4) área de conflito: `ST_Intersects` + `ST_Intersection` + `ST_Area`; (5) dissolução: `ST_Union` como agregação com `GROUP BY`; (6) recorte por limite: `ST_Intersection` com `ST_Intersects`; (7) ponto em polígono: `ST_Contains` com `ST_MakePoint`; (8) densidade: contagem dividida pela área em km²; (9) multicritério: CTE com buffer dos rios e `ST_Difference` com o município.

**46.** Pergunta: quais áreas urbanas têm população significativa e estão a mais de 1 km de qualquer unidade básica de saúde? Etapas: aquisição (IBGE, Censo, CSV de GNSS, Sentinel-2); carga (`ogr2ogr`, `\copy` + `ST_MakePoint`, índice GiST, `VACUUM ANALYZE`); validação (`ST_MakeValid`, vínculo da população por JOIN de atributo); análise (buffer de 1 km, diferença, interseção, NDVI); publicação (QGIS, GeoServer, lista priorizada).

**47.** Quatro gerações: Desktop; Corporativo (banco central multiusuário, fonte da verdade); Web e serviços (WMS, WFS, APIs); Nuvem. Arquitetura em camadas: Aquisição (GNSS, drones, satélite, GDAL/OGR); Armazenamento e análise (PostGIS no centro, pgRouting); Publicação (GeoServer, MapServer: WMS, WFS, tiles); Consumo (QGIS, Leaflet, OpenLayers).

**48.** O banco relacional resolve redundância, concorrência, integridade, segurança/permissões e escala; tabelas são ligadas por chaves primárias e estrangeiras, e a normalização evita repetição. ACID: Atomicidade (tudo ou nada), Consistência (regras sempre respeitadas), Isolamento (transações não se atropelam) e Durabilidade (o confirmado é permanente).

**49.** Views são consultas salvas; as materializadas guardam o resultado. Índices: B-tree e, no espacial, GiST; `EXPLAIN` mostra se são usados. Funções e triggers em SQL e PL/pgSQL; tipos especiais como JSONB e arranjos; MVCC para concorrência. Roles: `GRANT` e `REVOKE` pelo princípio do menor privilégio; autenticação com regras no `pg_hba.conf`; backup com `pg_dump`/`pg_restore` e PITR para casos críticos. Manutenção: `VACUUM`, `ANALYZE`, `postgresql.conf`, `pg_stat_statements`. No psql: `\l` lista bancos, `\c` conecta, `\dt` lista tabelas, `\d` descreve, `\q` sai; porta 5432; hierarquia cluster → banco → schema → tabela.

**50.** NDVI = (NIR − Vermelho) / (NIR + Vermelho): mede vegetação, vai de −1 a +1, e acima de 0,6 indica vegetação densa. NDWI = (Verde − NIR) / (Verde + NIR): corpos d'água, reservatórios e enchentes. SAVI = (NIR − Vermelho) / (NIR + Vermelho + L) × (1 + L): solo exposto, com L = 0,5 como o mais usado. Para o NDVI médio por talhão (estatística zonal): `SELECT t.id, (ST_SummaryStats(ST_Clip(r.rast, t.geom))).mean AS ndvi_medio FROM talhoes t JOIN ndvi_raster r ON ST_Intersects(r.rast, t.geom);`

---

**Fim do questionário.**
