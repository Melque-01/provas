const QUIZ_DATA = {
  "bd": {
    "id": "bd",
    "label": "Banco de Dados",
    "title": "PostGIS e Geoprocessamento",
    "subtitle": "PostgreSQL, PostGIS e análise espacial",
    "description": "Geoprocessamento, SQL, PostgreSQL/PostGIS, índices espaciais e raster.",
    "sections": [
      {
        "id": "mc",
        "title": "Múltipla escolha",
        "type": "mc",
        "range": "1–20",
        "questions": [
          {
            "number": 1,
            "prompt": "O que caracteriza a componente descritiva de um dado geográfico?",
            "options": [
              {
                "key": "A",
                "text": "As coordenadas da feição"
              },
              {
                "key": "B",
                "text": "Os atributos, como nome e data"
              },
              {
                "key": "C",
                "text": "O sistema de referência"
              },
              {
                "key": "D",
                "text": "O tipo de geometria"
              }
            ],
            "type": "mc",
            "id": "bd-2026-1",
            "answer": "B",
            "explanation": "A componente descritiva são os atributos; coordenadas são a parte espacial."
          },
          {
            "number": 2,
            "prompt": "Qual fenômeno é mais adequado ao modelo raster?",
            "options": [
              {
                "key": "A",
                "text": "Divisas de lotes"
              },
              {
                "key": "B",
                "text": "Rede de postes"
              },
              {
                "key": "C",
                "text": "Limites de municípios"
              },
              {
                "key": "D",
                "text": "Variação da temperatura em uma região"
              }
            ],
            "type": "mc",
            "id": "bd-2026-2",
            "answer": "D",
            "explanation": "Temperatura é contínua; as demais são feições discretas."
          },
          {
            "number": 3,
            "prompt": "Uma base está em SAD69 e outra em SIRGAS 2000. Antes de cruzá-las, deve-se:",
            "options": [
              {
                "key": "A",
                "text": "Converter uma delas com `ST_Transform`"
              },
              {
                "key": "B",
                "text": "Usá-las diretamente, pois são equivalentes"
              },
              {
                "key": "C",
                "text": "Trocar o SRID de uma com `ST_SetSRID`"
              },
              {
                "key": "D",
                "text": "Converter as duas para WKT"
              }
            ],
            "type": "mc",
            "id": "bd-2026-3",
            "answer": "A",
            "explanation": "SAD69 e SIRGAS 2000 diferem dezenas de metros; é preciso recalcular as coordenadas."
          },
          {
            "number": 4,
            "prompt": "Qual fuso UTM contém a longitude -44°?",
            "options": [
              {
                "key": "A",
                "text": "21"
              },
              {
                "key": "B",
                "text": "22"
              },
              {
                "key": "C",
                "text": "23"
              },
              {
                "key": "D",
                "text": "24"
              }
            ],
            "type": "mc",
            "id": "bd-2026-4",
            "answer": "C",
            "explanation": "(−44 + 180) / 6 = 22,67; parte inteira 22 + 1 = fuso 23."
          },
          {
            "number": 5,
            "prompt": "Uma coluna foi criada como `placa CHAR(7) NOT NULL UNIQUE`. É correto afirmar que ela:",
            "options": [
              {
                "key": "A",
                "text": "Aceita valores repetidos, desde que não nulos"
              },
              {
                "key": "B",
                "text": "Aceita apenas um valor nulo"
              },
              {
                "key": "C",
                "text": "Não aceita nulos nem repetições"
              },
              {
                "key": "D",
                "text": "É obrigatoriamente chave estrangeira"
              }
            ],
            "type": "mc",
            "id": "bd-2026-5",
            "answer": "C",
            "explanation": "`NOT NULL` impede nulos e `UNIQUE` impede repetições."
          },
          {
            "number": 6,
            "prompt": "Qual propriedade ACID garante que os dados confirmados sobrevivam a uma queda de energia?",
            "options": [
              {
                "key": "A",
                "text": "Durabilidade"
              },
              {
                "key": "B",
                "text": "Atomicidade"
              },
              {
                "key": "C",
                "text": "Consistência"
              },
              {
                "key": "D",
                "text": "Isolamento"
              }
            ],
            "type": "mc",
            "id": "bd-2026-6",
            "answer": "A",
            "explanation": "Durabilidade: o que recebeu `COMMIT` é permanente."
          },
          {
            "number": 7,
            "prompt": "Para listar todos os clientes, inclusive os que nunca compraram, usa-se:",
            "options": [
              {
                "key": "A",
                "text": "`clientes JOIN compras`"
              },
              {
                "key": "B",
                "text": "`clientes LEFT JOIN compras`"
              },
              {
                "key": "C",
                "text": "`clientes CROSS JOIN compras`"
              },
              {
                "key": "D",
                "text": "`compras JOIN clientes`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-7",
            "answer": "B",
            "explanation": "O `LEFT JOIN` mantém todas as linhas da tabela da esquerda."
          },
          {
            "number": 8,
            "prompt": "Qual WKT está escrito corretamente?",
            "options": [
              {
                "key": "A",
                "text": "`POLYGON(0 0, 1 0, 1 1, 0 0)`"
              },
              {
                "key": "B",
                "text": "`POLYGON((0 0, 1 0, 1 1))`"
              },
              {
                "key": "C",
                "text": "`POLYGON((0,0 1,0 1,1 0,0))`"
              },
              {
                "key": "D",
                "text": "`POLYGON((0 0, 1 0, 1 1, 0 0))`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-8",
            "answer": "D",
            "explanation": "Parênteses duplos, espaço entre X e Y e anel fechado."
          },
          {
            "number": 9,
            "prompt": "Qual função devolve uma nova geometria?",
            "options": [
              {
                "key": "A",
                "text": "`ST_Contains`"
              },
              {
                "key": "B",
                "text": "`ST_Touches`"
              },
              {
                "key": "C",
                "text": "`ST_DWithin`"
              },
              {
                "key": "D",
                "text": "`ST_Difference`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-9",
            "answer": "D",
            "explanation": "As outras são predicados e devolvem verdadeiro ou falso."
          },
          {
            "number": 10,
            "prompt": "Sobre `ST_Within(a, b)`, é correto afirmar que equivale a:",
            "options": [
              {
                "key": "A",
                "text": "`ST_Contains(a, b)`"
              },
              {
                "key": "B",
                "text": "`ST_Contains(b, a)`"
              },
              {
                "key": "C",
                "text": "`ST_Touches(a, b)`"
              },
              {
                "key": "D",
                "text": "`ST_Disjoint(a, b)`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-10",
            "answer": "B",
            "explanation": "\"A dentro de B\" é o mesmo que \"B contém A\"."
          },
          {
            "number": 11,
            "prompt": "Na fase de filtro, o índice GiST compara:",
            "options": [
              {
                "key": "A",
                "text": "Os contornos exatos"
              },
              {
                "key": "B",
                "text": "Os atributos da tabela"
              },
              {
                "key": "C",
                "text": "Os retângulos envolventes"
              },
              {
                "key": "D",
                "text": "Os centroides"
              }
            ],
            "type": "mc",
            "id": "bd-2026-11",
            "answer": "C",
            "explanation": "O contorno exato só é testado no refinamento."
          },
          {
            "number": 12,
            "prompt": "Um pixel tem NIR = 0,30 e vermelho = 0,30. Seu NDVI é:",
            "options": [
              {
                "key": "A",
                "text": "0"
              },
              {
                "key": "B",
                "text": "0,30"
              },
              {
                "key": "C",
                "text": "0,60"
              },
              {
                "key": "D",
                "text": "1"
              }
            ],
            "type": "mc",
            "id": "bd-2026-12",
            "answer": "A",
            "explanation": "(0,30 − 0,30) / (0,30 + 0,30) = 0."
          },
          {
            "number": 13,
            "prompt": "Qual código EPSG corresponde ao SIRGAS 2000 / UTM 23S?",
            "options": [
              {
                "key": "A",
                "text": "31983"
              },
              {
                "key": "B",
                "text": "4674"
              },
              {
                "key": "C",
                "text": "4326"
              },
              {
                "key": "D",
                "text": "3857"
              }
            ],
            "type": "mc",
            "id": "bd-2026-13",
            "answer": "A",
            "explanation": "31983 é SIRGAS 2000 / UTM 23S; 4674 é geográfico; 4326 é WGS84; 3857 é Web Mercator."
          },
          {
            "number": 14,
            "prompt": "Qual descrição corresponde ao modelo vetorial?",
            "options": [
              {
                "key": "A",
                "text": "Divide o espaço em uma grade de células, cada uma com um valor"
              },
              {
                "key": "B",
                "text": "Representa feições por pontos, linhas e polígonos, com limites definidos"
              },
              {
                "key": "C",
                "text": "Armazena apenas imagens de satélite e modelos digitais de elevação"
              },
              {
                "key": "D",
                "text": "Guarda somente atributos textuais, sem geometria"
              }
            ],
            "type": "mc",
            "id": "bd-2026-14",
            "answer": "B",
            "explanation": "Vetorial usa pontos, linhas e polígonos; raster usa células."
          },
          {
            "number": 15,
            "prompt": "O que `ST_DWithin(a, b, 300)` verifica?",
            "options": [
              {
                "key": "A",
                "text": "Se a distância entre a e b é maior que 300"
              },
              {
                "key": "B",
                "text": "Se a e b têm exatamente 300 pontos"
              },
              {
                "key": "C",
                "text": "Se a área comum entre a e b é de 300 m²"
              },
              {
                "key": "D",
                "text": "Se a distância entre a e b é de até 300 unidades"
              }
            ],
            "type": "mc",
            "id": "bd-2026-15",
            "answer": "D",
            "explanation": "`ST_DWithin` é verdadeiro quando a distância é menor ou igual a d."
          },
          {
            "number": 16,
            "prompt": "Para qual cenário o índice BRIN é mais indicado?",
            "options": [
              {
                "key": "A",
                "text": "Tabelas pequenas com muitas escritas"
              },
              {
                "key": "B",
                "text": "Consultas por chave primária"
              },
              {
                "key": "C",
                "text": "Tabelas gigantes, estáticas e com registros ordenados no disco"
              },
              {
                "key": "D",
                "text": "Dados sem qualquer ordem física no disco"
              }
            ],
            "type": "mc",
            "id": "bd-2026-16",
            "answer": "C",
            "explanation": "BRIN resume blocos; só vale a pena em tabelas enormes, quase estáticas e ordenadas fisicamente."
          },
          {
            "number": 17,
            "prompt": "Qual função do PostGIS raster recorta o raster pelo contorno de uma geometria?",
            "options": [
              {
                "key": "A",
                "text": "`ST_Value`"
              },
              {
                "key": "B",
                "text": "`ST_SummaryStats`"
              },
              {
                "key": "C",
                "text": "`ST_Clip`"
              },
              {
                "key": "D",
                "text": "`ST_Reclass`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-17",
            "answer": "C",
            "explanation": "`ST_Clip` recorta o raster pela geometria; `ST_Value` lê um pixel e `ST_SummaryStats` resume."
          },
          {
            "number": 18,
            "prompt": "Em um `LEFT JOIN`, por que usar `COUNT(o.id)` em vez de `COUNT(*)` para contar ocorrências?",
            "options": [
              {
                "key": "A",
                "text": "Porque `COUNT(*)` conta apenas linhas nulas"
              },
              {
                "key": "B",
                "text": "Porque `COUNT(o.id)` ignora os nulos e devolve zero para quem não tem ocorrência"
              },
              {
                "key": "C",
                "text": "Porque `COUNT(o.id)` soma as áreas das ocorrências"
              },
              {
                "key": "D",
                "text": "Porque `COUNT(*)` apaga as linhas sem par"
              }
            ],
            "type": "mc",
            "id": "bd-2026-18",
            "answer": "B",
            "explanation": "`COUNT(*)` conta a linha nula criada pelo `LEFT JOIN`; `COUNT(o.id)` ignora nulos e devolve zero."
          },
          {
            "number": 19,
            "prompt": "Qual é a diferença entre `ST_Intersects` e `ST_Intersection`?",
            "options": [
              {
                "key": "A",
                "text": "`ST_Intersects` devolve verdadeiro/falso; `ST_Intersection` devolve a geometria da parte comum"
              },
              {
                "key": "B",
                "text": "As duas devolvem verdadeiro/falso"
              },
              {
                "key": "C",
                "text": "As duas devolvem uma geometria"
              },
              {
                "key": "D",
                "text": "`ST_Intersection` só funciona com raster"
              }
            ],
            "type": "mc",
            "id": "bd-2026-19",
            "answer": "A",
            "explanation": "`ST_Intersects` é predicado; `ST_Intersection` devolve a geometria comum."
          },
          {
            "number": 20,
            "prompt": "Qual é a unidade do resultado de uma medição feita com o tipo `GEOGRAPHY`?",
            "options": [
              {
                "key": "A",
                "text": "Graus"
              },
              {
                "key": "B",
                "text": "Hectares"
              },
              {
                "key": "C",
                "text": "Pixels"
              },
              {
                "key": "D",
                "text": "Metros"
              }
            ],
            "type": "mc",
            "id": "bd-2026-20",
            "answer": "D",
            "explanation": "`GEOGRAPHY` mede sobre o elipsoide e sempre devolve metros."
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
            "prompt": "No WKT, a latitude (Y) vem antes da longitude (X).",
            "type": "tf",
            "id": "bd-2026-21",
            "answer": false,
            "explanation": "No WKT, X (longitude) vem antes de Y (latitude)."
          },
          {
            "number": 22,
            "prompt": "`ST_SetSRID` move as coordenadas para o novo sistema de referência.",
            "type": "tf",
            "id": "bd-2026-22",
            "answer": false,
            "explanation": "`ST_SetSRID` só troca o rótulo; para mover coordenadas use `ST_Transform`."
          },
          {
            "number": 23,
            "prompt": "Para medir áreas em uma coluna `GEOMETRY` em 4326, é necessário reprojetar para um SRC métrico ou usar `GEOGRAPHY`.",
            "type": "tf",
            "id": "bd-2026-23",
            "answer": true,
            "explanation": "Em 4326 a área sai em graus²; reprojete para UTM ou use `::geography`."
          },
          {
            "number": 24,
            "prompt": "O `LEFT JOIN` mantém todas as linhas da tabela da esquerda, mesmo sem correspondência.",
            "type": "tf",
            "id": "bd-2026-24",
            "answer": true,
            "explanation": "O `LEFT JOIN` mantém a esquerda e preenche a direita com `NULL`."
          },
          {
            "number": 25,
            "prompt": "O `WHERE` pode filtrar grupos usando funções de agregação como `SUM`.",
            "type": "tf",
            "id": "bd-2026-25",
            "answer": false,
            "explanation": "Agregações não podem ir no `WHERE`; use `HAVING` depois do `GROUP BY`."
          },
          {
            "number": 26,
            "prompt": "Uma view materializada guarda o resultado e precisa ser atualizada com `REFRESH MATERIALIZED VIEW`.",
            "type": "tf",
            "id": "bd-2026-26",
            "answer": true,
            "explanation": "A view materializada guarda o resultado e precisa de `REFRESH MATERIALIZED VIEW`."
          },
          {
            "number": 27,
            "prompt": "O índice GiST é criado com `USING GIST` e acelera consultas espaciais usando retângulos envolventes.",
            "type": "tf",
            "id": "bd-2026-27",
            "answer": true,
            "explanation": "GiST usa retângulos envolventes e acelera buscas espaciais."
          },
          {
            "number": 28,
            "prompt": "`ST_Distance(a, b) < d` usa o índice espacial melhor que `ST_DWithin(a, b, d)`.",
            "type": "tf",
            "id": "bd-2026-28",
            "answer": false,
            "explanation": "`ST_DWithin` usa o índice; `ST_Distance(a, b) < d` calcula todos os pares."
          },
          {
            "number": 29,
            "prompt": "O modelo raster é mais adequado para fenômenos contínuos, como altitude e temperatura.",
            "type": "tf",
            "id": "bd-2026-29",
            "answer": true,
            "explanation": "Raster é o modelo de fenômenos contínuos como altitude, temperatura e chuva."
          },
          {
            "number": 30,
            "prompt": "Um polígono WKT não precisa fechar o anel no primeiro ponto.",
            "type": "tf",
            "id": "bd-2026-30",
            "answer": false,
            "explanation": "O anel do polígono precisa fechar repetindo o primeiro ponto."
          }
        ]
      },
      {
        "id": "short",
        "title": "Aplicação: SQL e PostGIS",
        "type": "mc",
        "range": "31–40",
        "questions": [
          {
            "number": 31,
            "prompt": "Qual consulta lista o tipo e a área das ocorrências abertas, da maior para a menor?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT tipo, area_ha FROM ocorrencias ORDER BY area_ha DESC;`"
              },
              {
                "key": "B",
                "text": "`SELECT tipo, SUM(area_ha) FROM ocorrencias WHERE situacao = 'aberta';`"
              },
              {
                "key": "C",
                "text": "`SELECT tipo, area_ha FROM ocorrencias WHERE situacao = 'aberta' ORDER BY area_ha DESC;`"
              },
              {
                "key": "D",
                "text": "`SELECT tipo, area_ha FROM ocorrencias WHERE area_ha > 0 ORDER BY tipo;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-31",
            "answer": "C",
            "explanation": "`WHERE` filtra abertas; `ORDER BY area_ha DESC` ordena."
          },
          {
            "number": 32,
            "prompt": "Qual consulta mostra a área média das ocorrências por situação?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT situacao, round(AVG(area_ha), 2) AS media FROM ocorrencias GROUP BY situacao;`"
              },
              {
                "key": "B",
                "text": "`SELECT AVG(area_ha) FROM ocorrencias WHERE situacao IS NOT NULL;`"
              },
              {
                "key": "C",
                "text": "`SELECT situacao, SUM(area_ha) FROM ocorrencias GROUP BY situacao;`"
              },
              {
                "key": "D",
                "text": "`SELECT situacao, COUNT(*) FROM ocorrencias ORDER BY situacao;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-32",
            "answer": "A",
            "explanation": "`AVG` por grupo, com `GROUP BY situacao`."
          },
          {
            "number": 33,
            "prompt": "Qual consulta lista as equipes com mais de duas ocorrências?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT e.nome FROM equipes e WHERE e.id > 2;`"
              },
              {
                "key": "B",
                "text": "`SELECT COUNT(*) FROM ocorrencias WHERE equipe_id > 2;`"
              },
              {
                "key": "C",
                "text": "`SELECT e.nome, COUNT(*) FROM equipes e LEFT JOIN ocorrencias o ON o.equipe_id = e.id GROUP BY e.nome WHERE COUNT(*) > 2;`"
              },
              {
                "key": "D",
                "text": "`SELECT e.nome, COUNT(*) AS qtd FROM equipes e JOIN ocorrencias o ON o.equipe_id = e.id GROUP BY e.nome HAVING COUNT(*) > 2;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-33",
            "answer": "D",
            "explanation": "`HAVING` filtra grupos; `WHERE COUNT(*) > 2` é inválido."
          },
          {
            "number": 34,
            "prompt": "Qual sequência exclui todas as ocorrências dentro de uma transação, confere com `SELECT` e desfaz a operação?",
            "options": [
              {
                "key": "A",
                "text": "`BEGIN; DELETE FROM ocorrencias; SELECT COUNT(*) FROM ocorrencias; COMMIT;`"
              },
              {
                "key": "B",
                "text": "`BEGIN; DELETE FROM ocorrencias; SELECT COUNT(*) FROM ocorrencias; ROLLBACK;`"
              },
              {
                "key": "C",
                "text": "`DELETE FROM ocorrencias; SELECT COUNT(*) FROM ocorrencias; ROLLBACK;`"
              },
              {
                "key": "D",
                "text": "`BEGIN; SELECT COUNT(*) FROM ocorrencias; DELETE FROM ocorrencias; COMMIT;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-34",
            "answer": "B",
            "explanation": "`BEGIN` → `DELETE` → `SELECT` → `ROLLBACK` desfaz tudo."
          },
          {
            "number": 35,
            "prompt": "Qual consulta mostra o nome e as coordenadas (longitude e latitude, EPSG 4326) de cada nascente?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT nome, ST_X(geom), ST_Y(geom) FROM nascentes;`"
              },
              {
                "key": "B",
                "text": "`SELECT nome, ST_Transform(geom, 4326) FROM nascentes;`"
              },
              {
                "key": "C",
                "text": "`SELECT nome, ST_X(ST_Transform(geom, 4326)) AS lon, ST_Y(ST_Transform(geom, 4326)) AS lat FROM nascentes;`"
              },
              {
                "key": "D",
                "text": "`SELECT nome, ST_SetSRID(geom, 4326) FROM nascentes;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-35",
            "answer": "C",
            "explanation": "Reprojetar para 4326 antes de ler X e Y."
          },
          {
            "number": 36,
            "prompt": "Qual consulta lista as nascentes que estão dentro de alguma fazenda, com o nome da fazenda?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT n.nome, f.nome FROM nascentes n JOIN fazendas f ON ST_Within(n.geom, f.geom);`"
              },
              {
                "key": "B",
                "text": "`SELECT n.nome, f.nome FROM nascentes n JOIN fazendas f ON ST_Contains(n.geom, f.geom);`"
              },
              {
                "key": "C",
                "text": "`SELECT n.nome, f.nome FROM nascentes n CROSS JOIN fazendas f;`"
              },
              {
                "key": "D",
                "text": "`SELECT n.nome, f.nome FROM nascentes n, fazendas f WHERE ST_Distance(n.geom, f.geom) > 0;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-36",
            "answer": "A",
            "explanation": "`ST_Within(nascente, fazenda)` é o predicado correto."
          },
          {
            "number": 37,
            "prompt": "Qual consulta calcula quantos quilômetros do córrego passam dentro de cada zona?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT z.nome, ST_Length(c.geom) FROM zonas z JOIN corregos c ON ST_Intersects(c.geom, z.geom) ORDER BY z.nome;`"
              },
              {
                "key": "B",
                "text": "`SELECT SUM(ST_Length(c.geom)) FROM corregos c;`"
              },
              {
                "key": "C",
                "text": "`SELECT z.nome, ST_Area(ST_Intersection(c.geom, z.geom)) FROM zonas z JOIN corregos c ON ST_Intersects(c.geom, z.geom);`"
              },
              {
                "key": "D",
                "text": "`SELECT z.nome, round((ST_Length(ST_Intersection(c.geom, z.geom)) / 1000)::numeric, 2) AS km FROM zonas z JOIN corregos c ON ST_Intersects(c.geom, z.geom) ORDER BY km DESC;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-37",
            "answer": "D",
            "explanation": "`ST_Intersection` da linha com a zona, medida com `ST_Length`."
          },
          {
            "number": 38,
            "prompt": "Qual consulta calcula a área total em hectares a até 500 m de alguma nascente, sem contar sobreposições?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT SUM((ST_Area(ST_Buffer(geom, 500)) / 10000)::numeric) AS ha FROM nascentes;`"
              },
              {
                "key": "B",
                "text": "`SELECT round((ST_Area(ST_Union(ST_Buffer(geom, 500))) / 10000)::numeric, 1) AS ha FROM nascentes;`"
              },
              {
                "key": "C",
                "text": "`SELECT round((ST_Area(ST_Buffer(geom, 500)) / 10000)::numeric, 1) AS ha FROM nascentes;`"
              },
              {
                "key": "D",
                "text": "`SELECT round(ST_Area(ST_Union(geom))::numeric, 1) AS ha FROM nascentes;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-38",
            "answer": "B",
            "explanation": "`ST_Union` elimina as sobreposições dos buffers."
          },
          {
            "number": 39,
            "prompt": "Qual consulta conta nascentes por zona, incluindo as zonas que não têm nenhuma?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT z.nome AS zona, COUNT(n.id) AS nascentes FROM zonas z LEFT JOIN nascentes n ON ST_Contains(z.geom, n.geom) GROUP BY z.id, z.nome ORDER BY nascentes DESC, z.nome;`"
              },
              {
                "key": "B",
                "text": "`SELECT z.nome, COUNT(*) FROM zonas z JOIN nascentes n ON ST_Contains(z.geom, n.geom) GROUP BY z.nome;`"
              },
              {
                "key": "C",
                "text": "`SELECT z.nome, COUNT(n.id) FROM zonas z RIGHT JOIN nascentes n ON ST_Contains(z.geom, n.geom) GROUP BY z.nome;`"
              },
              {
                "key": "D",
                "text": "`SELECT COUNT(*) FROM zonas;`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-39",
            "answer": "A",
            "explanation": "`LEFT JOIN` mantém zonas vazias e `COUNT(n.id)` devolve zero."
          },
          {
            "number": 40,
            "prompt": "Qual consulta encontra a fazenda mais próxima de cada nascente usando KNN e `LATERAL`?",
            "options": [
              {
                "key": "A",
                "text": "`SELECT n.nome, f.nome FROM nascentes n, fazendas f ORDER BY ST_Distance(n.geom, f.geom) LIMIT 1;`"
              },
              {
                "key": "B",
                "text": "`SELECT n.nome, ST_Union(f.geom) FROM nascentes n JOIN fazendas f ON ST_Intersects(n.geom, f.geom) GROUP BY n.nome;`"
              },
              {
                "key": "C",
                "text": "`SELECT n.nome, v.nome FROM nascentes n CROSS JOIN LATERAL (SELECT f.nome FROM fazendas f ORDER BY n.geom <-> f.geom LIMIT 1) AS v;`"
              },
              {
                "key": "D",
                "text": "`SELECT n.nome, f.nome FROM nascentes n JOIN fazendas f ON ST_Distance(n.geom, f.geom) = (SELECT MIN(ST_Distance(n.geom, f.geom)) FROM fazendas f);`"
              }
            ],
            "type": "mc",
            "id": "bd-2026-40",
            "answer": "C",
            "explanation": "`<->` ordena por distância com índice; `LATERAL` repete por nascente."
          }
        ]
      },
      {
        "id": "disc",
        "title": "Análise e projeto",
        "type": "mc",
        "range": "41–50",
        "questions": [
          {
            "number": 41,
            "prompt": "Um colega mediu a área de um sítio com `ST_Area(geom)` e obteve 0,0000123. O que aconteceu e como corrigir?",
            "options": [
              {
                "key": "A",
                "text": "O banco está sem PostGIS; instalar a extensão resolve."
              },
              {
                "key": "B",
                "text": "Falta índice GiST; criar o índice devolve a área correta."
              },
              {
                "key": "C",
                "text": "O valor já está em hectares; basta multiplicar por 10000."
              },
              {
                "key": "D",
                "text": "A geometria está em SRC geográfico (graus), então a área saiu em graus². Corrija com `ST_Transform(geom, 31982)` antes do `ST_Area` ou use `geom::geography`."
              }
            ],
            "type": "mc",
            "id": "bd-2026-41",
            "answer": "D",
            "explanation": "Área em graus²: reprojetar para métrico ou usar `::geography`."
          },
          {
            "number": 42,
            "prompt": "Por que trocar `ST_Distance(a, b) < 200` por `ST_DWithin(a, b, 200)` torna a consulta mais rápida?",
            "options": [
              {
                "key": "A",
                "text": "Porque `ST_DWithin` calcula a área em vez da distância."
              },
              {
                "key": "B",
                "text": "Porque `ST_DWithin` usa o índice espacial: descarta pelos retângulos envolventes e faz o teste exato só nos candidatos."
              },
              {
                "key": "C",
                "text": "Porque `ST_Distance` não aceita geometrias em 4326."
              },
              {
                "key": "D",
                "text": "Porque `ST_DWithin` ignora o SRID das geometrias."
              }
            ],
            "type": "mc",
            "id": "bd-2026-42",
            "answer": "B",
            "explanation": "`ST_DWithin` é predicado indexável; `ST_Distance < d` calcula todos os pares."
          },
          {
            "number": 43,
            "prompt": "Uma empresa de aviação quer calcular distâncias entre aeroportos de vários países. Que tipo do PostGIS você recomendaria?",
            "options": [
              {
                "key": "A",
                "text": "`GEOGRAPHY`, porque mede sobre a superfície curva e devolve metros mesmo em longas distâncias entre países."
              },
              {
                "key": "B",
                "text": "`GEOMETRY` em 4326, porque graus sempre dão distâncias exatas."
              },
              {
                "key": "C",
                "text": "raster, porque aeroportos são células de uma grade."
              },
              {
                "key": "D",
                "text": "`GEOMETRY` em 3857, porque é a projeção dos mapas da web."
              }
            ],
            "type": "mc",
            "id": "bd-2026-43",
            "answer": "A",
            "explanation": "`GEOGRAPHY` mede no elipsoide e devolve metros em longas distâncias."
          },
          {
            "number": 44,
            "prompt": "Qual alternativa diferencia componente espacial e descritiva de um dado geográfico?",
            "options": [
              {
                "key": "A",
                "text": "Espacial = atributos (nome, data); descritiva = coordenadas."
              },
              {
                "key": "B",
                "text": "Espacial = só raster; descritiva = só vetorial."
              },
              {
                "key": "C",
                "text": "Espacial = onde está (coordenadas/geometria); descritiva = o que é (atributos). Em uma nascente, o ponto é espacial e o nome/vazão são descritivos."
              },
              {
                "key": "D",
                "text": "As duas expressões são sinônimos de SRC."
              }
            ],
            "type": "mc",
            "id": "bd-2026-44",
            "answer": "C",
            "explanation": "Espacial = onde; descritiva = o quê (atributos)."
          },
          {
            "number": 45,
            "prompt": "Por que bases em SAD69 e SIRGAS 2000 não devem ser misturadas sem conversão?",
            "options": [
              {
                "key": "A",
                "text": "Datum é o tamanho do pixel; misturar bases só muda as cores do mapa."
              },
              {
                "key": "B",
                "text": "SAD69 e SIRGAS 2000 são equivalentes, então não precisa converter."
              },
              {
                "key": "C",
                "text": "Basta trocar o rótulo com `ST_SetSRID` para alinhar as bases."
              },
              {
                "key": "D",
                "text": "Datum posiciona o elipsoide em relação à Terra. SAD69 e SIRGAS 2000 podem diferir dezenas de metros; é preciso `ST_Transform`."
              }
            ],
            "type": "mc",
            "id": "bd-2026-45",
            "answer": "D",
            "explanation": "SAD69 e SIRGAS 2000 diferem de dezenas de metros; `ST_Transform`, não `ST_SetSRID`."
          },
          {
            "number": 46,
            "prompt": "Como o índice espacial acelera uma consulta?",
            "options": [
              {
                "key": "A",
                "text": "Filtro pelos retângulos envolventes e refinamento com o teste geométrico exato só nos candidatos."
              },
              {
                "key": "B",
                "text": "Compactação e descompactação da geometria."
              },
              {
                "key": "C",
                "text": "Autenticação e autorização do usuário."
              },
              {
                "key": "D",
                "text": "Buffer e união das geometrias."
              }
            ],
            "type": "mc",
            "id": "bd-2026-46",
            "answer": "A",
            "explanation": "Filtro por bounding boxes e refinamento exato nos candidatos."
          },
          {
            "number": 47,
            "prompt": "Qual alternativa diferencia `INNER JOIN` e `LEFT JOIN`?",
            "options": [
              {
                "key": "A",
                "text": "`INNER JOIN` mantém todas as linhas da esquerda; `LEFT JOIN` só os pares."
              },
              {
                "key": "B",
                "text": "`LEFT JOIN` mantém todas as linhas da esquerda, com `NULL` à direita quando não há par; é o certo para listar equipes sem ocorrências."
              },
              {
                "key": "C",
                "text": "Os dois devolvem sempre o mesmo resultado."
              },
              {
                "key": "D",
                "text": "`LEFT JOIN` só funciona com colunas PostGIS."
              }
            ],
            "type": "mc",
            "id": "bd-2026-47",
            "answer": "B",
            "explanation": "`LEFT JOIN` mantém a esquerda com `NULL` quando não há par."
          },
          {
            "number": 48,
            "prompt": "O que é uma transação e qual o papel de `BEGIN`, `COMMIT` e `ROLLBACK`?",
            "options": [
              {
                "key": "A",
                "text": "`BEGIN` confirma; `COMMIT` inicia; `ROLLBACK` apaga a tabela."
              },
              {
                "key": "B",
                "text": "Transação só existe em planilhas eletrônicas."
              },
              {
                "key": "C",
                "text": "`ROLLBACK` confirma parcialmente as alterações."
              },
              {
                "key": "D",
                "text": "Transação é uma unidade indivisível: `BEGIN` inicia, `COMMIT` confirma, `ROLLBACK` desfaz."
              }
            ],
            "type": "mc",
            "id": "bd-2026-48",
            "answer": "D",
            "explanation": "`BEGIN` inicia, `COMMIT` confirma, `ROLLBACK` desfaz."
          },
          {
            "number": 49,
            "prompt": "Qual alternativa diferencia `GEOMETRY` e `GEOGRAPHY`?",
            "options": [
              {
                "key": "A",
                "text": "`GEOMETRY` usa o elipsoide; `GEOGRAPHY` o plano cartesiano."
              },
              {
                "key": "B",
                "text": "As duas são iguais em precisão, funções e velocidade."
              },
              {
                "key": "C",
                "text": "`GEOMETRY`: plano, unidade do SRC, mais rápido e completo; `GEOGRAPHY`: elipsoide, sempre metros, mais lento. Use `GEOGRAPHY` para longas distâncias."
              },
              {
                "key": "D",
                "text": "`GEOGRAPHY` só aceita raster."
              }
            ],
            "type": "mc",
            "id": "bd-2026-49",
            "answer": "C",
            "explanation": "`GEOMETRY` plano/SRC; `GEOGRAPHY` elipsoide/metros."
          },
          {
            "number": 50,
            "prompt": "Qual alternativa define o NDVI e sua leitura?",
            "options": [
              {
                "key": "A",
                "text": "NDVI = (NIR − Vermelho) / (NIR + Vermelho): acima de 0,6 é vegetação densa; perto de zero, solo exposto; negativo costuma ser água, nuvem ou sombra."
              },
              {
                "key": "B",
                "text": "NDVI = (NIR + Vermelho) / 2; o resultado é sempre positivo."
              },
              {
                "key": "C",
                "text": "NDVI = área / perímetro; mede densidade populacional."
              },
              {
                "key": "D",
                "text": "NDVI = Vermelho − NIR; serve para calcular relevo."
              }
            ],
            "type": "mc",
            "id": "bd-2026-50",
            "answer": "A",
            "explanation": "NDVI = (NIR − Vermelho) / (NIR + Vermelho)."
          }
        ]
      }
    ]
  },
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
                "text": "Capacidade ilimitada; perda de nomes; acesso por um único processo."
              },
              {
                "key": "B",
                "text": "Capacidade limitada; perda ao terminar; acesso por um único processo."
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
            "answer": "B",
            "explanation": "Espaço de endereçamento é limitado, volátil e privado de um processo."
          },
          {
            "number": 2,
            "prompt": "Quais são os três requisitos do armazenamento de longo prazo?",
            "options": [
              {
                "key": "A",
                "text": "Velocidade, criptografia e compactação."
              },
              {
                "key": "B",
                "text": "Redundância, backup e replicação."
              },
              {
                "key": "C",
                "text": "Nomeação, extensão e permissão."
              },
              {
                "key": "D",
                "text": "Capacidade, persistência e compartilhamento."
              }
            ],
            "type": "mc",
            "id": "os-2",
            "answer": "D",
            "explanation": "Capacidade, persistência e compartilhamento são os três requisitos."
          },
          {
            "number": 3,
            "prompt": "Como o disco é visto pelo sistema de arquivos?",
            "options": [
              {
                "key": "A",
                "text": "Como uma árvore de diretórios hierárquica, percorrida pela chave."
              },
              {
                "key": "B",
                "text": "Como um conjunto de processos em execução simultânea no sistema."
              },
              {
                "key": "C",
                "text": "Como uma sequência linear de blocos fixos, lidos e escritos."
              },
              {
                "key": "D",
                "text": "Como uma memória RAM volátil, dividida em páginas fixas."
              }
            ],
            "type": "mc",
            "id": "os-3",
            "answer": "C",
            "explanation": "O disco é uma sequência linear de blocos fixos; o SO só lê/escreve blocos."
          },
          {
            "number": 4,
            "prompt": "O que o arquivo abstrai?",
            "options": [
              {
                "key": "A",
                "text": "O disco e a localização física dos dados."
              },
              {
                "key": "B",
                "text": "O processador, as threads e a execução ativa."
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
            "answer": "A",
            "explanation": "O arquivo esconde a localização física e a organização do disco."
          },
          {
            "number": 5,
            "prompt": "No UNIX/Linux, os nomes `maria`, `Maria` e `MARIA`:",
            "options": [
              {
                "key": "A",
                "text": "São três arquivos diferentes, com conteúdo independente."
              },
              {
                "key": "B",
                "text": "São o mesmo arquivo, independente de diretório."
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
            "answer": "A",
            "explanation": "UNIX diferencia maiúsculas de minúsculas."
          },
          {
            "number": 6,
            "prompt": "O padrão 8.3 significa:",
            "options": [
              {
                "key": "A",
                "text": "8 bits por caractere e 3 níveis de diretório."
              },
              {
                "key": "B",
                "text": "8 blocos de dados e 3 blocos de metadados."
              },
              {
                "key": "C",
                "text": "8 caracteres de nome e 3 caracteres de extensão."
              },
              {
                "key": "D",
                "text": "8 arquivos por diretório e 3 diretórios por disco."
              }
            ],
            "type": "mc",
            "id": "os-6",
            "answer": "C",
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
                "text": "NTFS."
              },
              {
                "key": "C",
                "text": "FAT-32."
              },
              {
                "key": "D",
                "text": "exFAT."
              }
            ],
            "type": "mc",
            "id": "os-7",
            "answer": "B",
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
                "text": "FAT-16."
              },
              {
                "key": "D",
                "text": "exFAT."
              }
            ],
            "type": "mc",
            "id": "os-8",
            "answer": "D",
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
                "text": "São obrigatórias e registradas pelo sistema usado."
              },
              {
                "key": "C",
                "text": "Só existem em arquivos binários executáveis usados."
              },
              {
                "key": "D",
                "text": "São apenas convenção; o sistema não impõe."
              }
            ],
            "type": "mc",
            "id": "os-9",
            "answer": "D",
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
                "text": "O arquivo é executado como se fosse um programa."
              },
              {
                "key": "C",
                "text": "O Word abre o arquivo; a extensão registra programa."
              },
              {
                "key": "D",
                "text": "O Windows recusa abrir qualquer arquivo com extensão hoje."
              }
            ],
            "type": "mc",
            "id": "os-10",
            "answer": "C",
            "explanation": "Windows associa a extensão a um programa proprietário."
          },
          {
            "number": 11,
            "prompt": "Qual estrutura de arquivo é usada por UNIX/Linux, OS X e Windows?",
            "options": [
              {
                "key": "A",
                "text": "Sequência de bytes, interpretada pelos programas."
              },
              {
                "key": "B",
                "text": "Sequência de registros de tamanho fixo."
              },
              {
                "key": "C",
                "text": "Árvore de registros ordenada por chave."
              },
              {
                "key": "D",
                "text": "Registros de tamanho variável, sem chave."
              }
            ],
            "type": "mc",
            "id": "os-11",
            "answer": "A",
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
                "text": "Diretórios e estruturas do sistema usado."
              },
              {
                "key": "C",
                "text": "Dispositivos seriais: terminais, impressoras e redes."
              },
              {
                "key": "D",
                "text": "Arquivos executáveis, bibliotecas e módulos compilados."
              }
            ],
            "type": "mc",
            "id": "os-13",
            "answer": "C",
            "explanation": "Especiais de caracteres modelam dispositivos seriais de E/S."
          },
          {
            "number": 14,
            "prompt": "Qual é a função do número mágico no cabeçalho de um executável?",
            "options": [
              {
                "key": "A",
                "text": "Identificar o arquivo como executável, evitando erros."
              },
              {
                "key": "B",
                "text": "Criptografar o código-fonte do programa inteiro usado."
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
            "answer": "A",
            "explanation": "O número mágico identifica o formato executável."
          },
          {
            "number": 15,
            "prompt": "Qual afirmação sobre acesso sequencial e acesso aleatório é correta?",
            "options": [
              {
                "key": "A",
                "text": "O aleatório só lê do começo ao fim."
              },
              {
                "key": "B",
                "text": "O sequencial rebobina; o aleatório usa o `seek`."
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
            "answer": "B",
            "explanation": "Sequencial pode rebobinar; aleatório usa `seek` e lê em qualquer ordem."
          },
          {
            "number": 16,
            "prompt": "Como funciona a flag de arquivamento usada em backup?",
            "options": [
              {
                "key": "A",
                "text": "O sistema zera o bit; o backup o recoloca depois."
              },
              {
                "key": "B",
                "text": "O bit indica que o arquivo é somente leitura."
              },
              {
                "key": "C",
                "text": "O bit apaga o arquivo logo depois do backup."
              },
              {
                "key": "D",
                "text": "O backup zera o bit; o SO o recoloca depois."
              }
            ],
            "type": "mc",
            "id": "os-16",
            "answer": "D",
            "explanation": "Backup zera; o SO recoloca o bit quando o arquivo muda."
          },
          {
            "number": 17,
            "prompt": "Por que a chamada `close` é importante?",
            "options": [
              {
                "key": "A",
                "text": "Criptografa o arquivo fechado no disco rígido atual."
              },
              {
                "key": "B",
                "text": "Libera a tabela interna e grava o último bloco."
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
            "answer": "B",
            "explanation": "`close` libera a tabela interna e força a gravação do último bloco."
          },
          {
            "number": 18,
            "prompt": "No programa `copyfile`, por que `write` usa `rd_count` e não `BUF_SIZE`?",
            "options": [
              {
                "key": "A",
                "text": "O `BUF_SIZE` é maior que o disco inteiro."
              },
              {
                "key": "B",
                "text": "O `rd_count` é o número do descritor aberto."
              },
              {
                "key": "C",
                "text": "O `write` não aceita buffer de dados usados."
              },
              {
                "key": "D",
                "text": "O último `read` pode retornar menos de 4096."
              }
            ],
            "type": "mc",
            "id": "os-18",
            "answer": "D",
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
                "text": "Remove o arquivo e libera espaço no disco."
              },
              {
                "key": "C",
                "text": "Carrega atributos e endereços de disco na memória."
              },
              {
                "key": "D",
                "text": "Renomeia o arquivo no disco, mantendo os dados."
              }
            ],
            "type": "mc",
            "id": "os-20",
            "answer": "C",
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
            "answer": "Porque o programa usa apenas as chamadas lógicas `open`, `read`, `write` e `close`, com descritores de arquivo. Ele não sabe onde os blocos estão no disco, qual é o tamanho do bloco, como o espaço livre é gerenciado ou como o arquivo está alocado. O SO e o sistema de arquivos traduzem essas operações para os blocos físicos. É a abstração do arquivo funcionando: o programa enxerga um fluxo de bytes, não o hardware."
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
                "text": "Um único firewall forte no perímetro da rede."
              },
              {
                "key": "B",
                "text": "Antivírus instalado apenas nos servidores da rede interna."
              },
              {
                "key": "C",
                "text": "Várias camadas; se uma falha, a próxima segura."
              },
              {
                "key": "D",
                "text": "Criptografia aplicada a todo o tráfego da rede."
              }
            ],
            "type": "mc",
            "id": "si-1",
            "answer": "C",
            "explanation": "Defesa em profundidade = várias camadas independentes."
          },
          {
            "number": 2,
            "prompt": "Qual é a função principal de um firewall?",
            "options": [
              {
                "key": "A",
                "text": "Filtrar o tráfego entre redes por regras definidas."
              },
              {
                "key": "B",
                "text": "Remover malwares dos computadores de toda a empresa."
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
            "answer": "A",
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
                "text": "Todas aplicadas ao mesmo tempo, sem ordem definida."
              },
              {
                "key": "D",
                "text": "De cima para baixo; vale a primeira que combina."
              }
            ],
            "type": "mc",
            "id": "si-3",
            "answer": "D",
            "explanation": "Regras são lidas de cima para baixo; a primeira que combina vale."
          },
          {
            "number": 4,
            "prompt": "O que significa “negar tudo por padrão” em um firewall?",
            "options": [
              {
                "key": "A",
                "text": "Permitir tudo por padrão; negar exceções conhecidas hoje."
              },
              {
                "key": "B",
                "text": "Negar tudo por padrão; liberar só o necessário."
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
            "answer": "B",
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
                "text": "Analisa apenas o conteúdo da aplicação usada na rede."
              },
              {
                "key": "C",
                "text": "Só funciona com tráfego criptografado por TLS na rede."
              },
              {
                "key": "D",
                "text": "Analisa cabeçalho e estado; só libera respostas pedidas dentro."
              }
            ],
            "type": "mc",
            "id": "si-5",
            "answer": "D",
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
                "text": "Intermediário que faz pedidos no lugar do usuário."
              },
              {
                "key": "C",
                "text": "Instala antivírus no computador de cada usuário hoje."
              },
              {
                "key": "D",
                "text": "Resolve nomes de domínio para endereços IP usados."
              }
            ],
            "type": "mc",
            "id": "si-6",
            "answer": "B",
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
                "text": "Dois roteadores com uma DMZ entre eles na rede."
              },
              {
                "key": "C",
                "text": "Um servidor com duas placas e encaminhamento desligado."
              },
              {
                "key": "D",
                "text": "Uma rede apenas sem fio, sem firewall algum."
              }
            ],
            "type": "mc",
            "id": "si-8",
            "answer": "C",
            "explanation": "Duas placas, encaminhamento desligado, passagem só via serviço/proxy."
          },
          {
            "number": 9,
            "prompt": "Quais são os componentes da arquitetura Screened Host?",
            "options": [
              {
                "key": "A",
                "text": "Dois filtros de rede e uma DMZ ampla."
              },
              {
                "key": "B",
                "text": "Roteador de filtragem na internet + bastion interno."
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
            "answer": "B",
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
                "text": "Segmentar a rede desativa o firewall do perímetro inteiro."
              },
              {
                "key": "D",
                "text": "VLANs, sub-redes e zonas separam setores com um link."
              }
            ],
            "type": "mc",
            "id": "si-11",
            "answer": "D",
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
                "text": "Um ataque real que passou sem ser detectado."
              },
              {
                "key": "B",
                "text": "Um alarme para algo que não era ataque."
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
            "answer": "A",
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
                "text": "Só detecta regras de política da empresa."
              },
              {
                "key": "D",
                "text": "Não pega ataques novos, como zero-day recentes."
              }
            ],
            "type": "mc",
            "id": "si-14",
            "answer": "D",
            "explanation": "Assinaturas só reconhecem ataques conhecidos."
          },
          {
            "number": 15,
            "prompt": "Qual é a principal fraqueza da detecção por anomalias?",
            "options": [
              {
                "key": "A",
                "text": "Só detecta ataques já conhecidos pelo catálogo usado."
              },
              {
                "key": "B",
                "text": "Gera mais falsos positivos e aprende o normal."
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
            "answer": "B",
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
                "text": "Ambos só veem tráfego criptografado por TLS na rede."
              },
              {
                "key": "C",
                "text": "O HIDS vê arquivos e processos; o NIDS, pacotes."
              },
              {
                "key": "D",
                "text": "Ambos são firewalls de perímetro da rede usada hoje."
              }
            ],
            "type": "mc",
            "id": "si-16",
            "answer": "C",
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
                "text": "Honeypot é um servidor de produção real da empresa."
              },
              {
                "key": "D",
                "text": "Honeypot é uma isca; honeynet é uma rede de iscas."
              }
            ],
            "type": "mc",
            "id": "si-17",
            "answer": "D",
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
                "text": "Um método de criptografar o tráfego usado hoje."
              },
              {
                "key": "C",
                "text": "Inspeção que analisa o conteúdo (payload) do pacote."
              },
              {
                "key": "D",
                "text": "Um bloqueio total do HTTPS da rede usada."
              }
            ],
            "type": "mc",
            "id": "si-19",
            "answer": "C",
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
                "text": "Controlar quem e o que entra na rede."
              },
              {
                "key": "C",
                "text": "Apenas filtrar os e-mails recebidos pela empresa hoje."
              },
              {
                "key": "D",
                "text": "Apenas criptografar o Wi-Fi da empresa inteira usada."
              }
            ],
            "type": "mc",
            "id": "si-20",
            "answer": "B",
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
            "answer": "O NAC verifica a conformidade (postura) do dispositivo, não só a identidade. Se o notebook está autenticado, mas desatualizado, o NAC pode colocá-lo em quarentena ou em uma VLAN de remediação, onde ele só alcança o que precisa para se corrigir (como o servidor de atualizações). Depois de corrigido, o dispositivo é reavaliado e liberado. O antigo NAP da Microsoft tinha a mesma ideia: checar a “saúde” do computador (antivírus, firewall, atualizações) e restringir quem não estivesse em conformidade. Foi descontinuado, mas o conceito continua nos NACs atuais."
          }
        ]
      }
    ]
  },
  "prog3": {
    "id": "prog3",
    "label": "Programação III",
    "title": "PHP, Adianti e UI/UX",
    "subtitle": "Linguagem Técnica de Programação III",
    "description": "PHP, orientação a objetos, Adianti Framework e interfaces.",
    "sections": [
      {
        "id": "mc",
        "title": "Múltipla escolha",
        "type": "mc",
        "range": "1–20",
        "questions": [
          {
            "number": 1,
            "prompt": "Qual é a principal vantagem de utilizar um framework no desenvolvimento?",
            "options": [
              {
                "key": "A",
                "text": "Escrever todo o código do zero, sem bibliotecas."
              },
              {
                "key": "B",
                "text": "Eliminar a necessidade de banco de dados."
              },
              {
                "key": "C",
                "text": "Reutilizar componentes prontos e padronizar o código."
              },
              {
                "key": "D",
                "text": "Substituir a linguagem PHP por HTML puro."
              }
            ],
            "type": "mc",
            "id": "prog3-1",
            "answer": "C",
            "explanation": "Framework reutiliza componentes e padroniza o código."
          },
          {
            "number": 2,
            "prompt": "Qual é a finalidade do PHP no sistema desenvolvido?",
            "options": [
              {
                "key": "A",
                "text": "Definir apenas o visual e as cores da interface."
              },
              {
                "key": "B",
                "text": "Rodar exclusivamente no navegador do usuário."
              },
              {
                "key": "C",
                "text": "Substituir o banco de dados e a persistência."
              },
              {
                "key": "D",
                "text": "Executar a lógica no servidor e processar dados."
              }
            ],
            "type": "mc",
            "id": "prog3-2",
            "answer": "D",
            "explanation": "PHP executa a lógica no servidor."
          },
          {
            "number": 3,
            "prompt": "O que é uma classe na programação orientada a objetos?",
            "options": [
              {
                "key": "A",
                "text": "Modelo que define atributos e métodos do objeto."
              },
              {
                "key": "B",
                "text": "Arquivo de imagem usado pela interface do sistema."
              },
              {
                "key": "C",
                "text": "Banco de dados que guarda apenas números."
              },
              {
                "key": "D",
                "text": "Função isolada que não possui estado interno."
              }
            ],
            "type": "mc",
            "id": "prog3-3",
            "answer": "A",
            "explanation": "Classe é o modelo para criar objetos."
          },
          {
            "number": 4,
            "prompt": "O que significa `class atendimento1 extends TPage`?",
            "options": [
              {
                "key": "A",
                "text": "A classe apaga a TPage e cria outra página."
              },
              {
                "key": "B",
                "text": "A classe herda recursos e comportamentos de TPage."
              },
              {
                "key": "C",
                "text": "A classe transforma TPage em um banco de dados."
              },
              {
                "key": "D",
                "text": "A classe impede o uso de métodos da classe pai."
              }
            ],
            "type": "mc",
            "id": "prog3-4",
            "answer": "B",
            "explanation": "`extends` indica herança de TPage."
          },
          {
            "number": 5,
            "prompt": "Qual é a finalidade da classe TPage?",
            "options": [
              {
                "key": "A",
                "text": "Validar e-mails e campos obrigatórios do formulário."
              },
              {
                "key": "B",
                "text": "Representar uma página e organizar seus componentes."
              },
              {
                "key": "C",
                "text": "Guardar dados da sessão entre requisições."
              },
              {
                "key": "D",
                "text": "Criar tabelas e índices no banco de dados."
              }
            ],
            "type": "mc",
            "id": "prog3-5",
            "answer": "B",
            "explanation": "TPage representa uma página da aplicação."
          },
          {
            "number": 6,
            "prompt": "Qual é a função do método `__construct()` em uma classe PHP?",
            "options": [
              {
                "key": "A",
                "text": "Executado apenas quando o usuário fecha o sistema."
              },
              {
                "key": "B",
                "text": "Substitui o método `parent::__construct()` da classe pai."
              },
              {
                "key": "C",
                "text": "Cria automaticamente o banco de dados do sistema."
              },
              {
                "key": "D",
                "text": "Executado ao instanciar o objeto; inicializa a página."
              }
            ],
            "type": "mc",
            "id": "prog3-6",
            "answer": "D",
            "explanation": "O construtor roda ao instanciar o objeto."
          },
          {
            "number": 7,
            "prompt": "Para que serve a instrução `parent::__construct()`?",
            "options": [
              {
                "key": "A",
                "text": "Executar o construtor da classe pai antes."
              },
              {
                "key": "B",
                "text": "Criar uma nova instância da classe filha."
              },
              {
                "key": "C",
                "text": "Apagar os atributos herdados da classe pai."
              },
              {
                "key": "D",
                "text": "Validar os campos do formulário no navegador."
              }
            ],
            "type": "mc",
            "id": "prog3-7",
            "answer": "A",
            "explanation": "Chama o construtor da classe pai."
          },
          {
            "number": 8,
            "prompt": "O que significa a declaração `private $form`?",
            "options": [
              {
                "key": "A",
                "text": "Atributo público acessível por qualquer classe."
              },
              {
                "key": "B",
                "text": "Método que cria formulários automaticamente."
              },
              {
                "key": "C",
                "text": "Atributo acessível apenas dentro da própria classe."
              },
              {
                "key": "D",
                "text": "Constante global usada por todas as páginas."
              }
            ],
            "type": "mc",
            "id": "prog3-8",
            "answer": "C",
            "explanation": "`private` restringe o acesso à própria classe."
          },
          {
            "number": 9,
            "prompt": "Qual é a finalidade do operador `new` em PHP?",
            "options": [
              {
                "key": "A",
                "text": "Criar uma instância de uma classe."
              },
              {
                "key": "B",
                "text": "Declarar uma variável privada na classe."
              },
              {
                "key": "C",
                "text": "Executar o construtor da classe pai."
              },
              {
                "key": "D",
                "text": "Importar uma biblioteca externa no PHP."
              }
            ],
            "type": "mc",
            "id": "prog3-9",
            "answer": "A",
            "explanation": "`new` cria uma instância."
          },
          {
            "number": 10,
            "prompt": "Qual é a finalidade do `TRequiredValidator`?",
            "options": [
              {
                "key": "A",
                "text": "Definir o formato de exibição de uma data."
              },
              {
                "key": "B",
                "text": "Armazenar os dados do formulário na sessão."
              },
              {
                "key": "C",
                "text": "Verificar se um campo obrigatório foi preenchido."
              },
              {
                "key": "D",
                "text": "Criar uma lista de opções para o usuário."
              }
            ],
            "type": "mc",
            "id": "prog3-10",
            "answer": "C",
            "explanation": "TRequiredValidator verifica campo obrigatório."
          },
          {
            "number": 11,
            "prompt": "Qual é a diferença entre os componentes `TEntry` e `TText`?",
            "options": [
              {
                "key": "A",
                "text": "TEntry aceita várias linhas; TText é uma linha."
              },
              {
                "key": "B",
                "text": "TEntry é uma linha; TText aceita várias linhas."
              },
              {
                "key": "C",
                "text": "Ambos servem apenas para exibir imagens."
              },
              {
                "key": "D",
                "text": "Ambos validam endereços de e-mail automaticamente."
              }
            ],
            "type": "mc",
            "id": "prog3-11",
            "answer": "B",
            "explanation": "TEntry é uma linha; TText é multilinha."
          },
          {
            "number": 12,
            "prompt": "Para que serve o componente `TCombo`?",
            "options": [
              {
                "key": "A",
                "text": "Marcar várias opções visíveis ao mesmo tempo."
              },
              {
                "key": "B",
                "text": "Pesquisar e selecionar múltiplos itens."
              },
              {
                "key": "C",
                "text": "Exibir a sequência de etapas do cadastro."
              },
              {
                "key": "D",
                "text": "Selecionar um valor único em uma lista."
              }
            ],
            "type": "mc",
            "id": "prog3-12",
            "answer": "D",
            "explanation": "TCombo permite uma escolha."
          },
          {
            "number": 13,
            "prompt": "Qual é a finalidade do componente `TCheckGroup`?",
            "options": [
              {
                "key": "A",
                "text": "Permitir selecionar apenas uma opção da lista."
              },
              {
                "key": "B",
                "text": "Pesquisar itens em uma base remota."
              },
              {
                "key": "C",
                "text": "Validar os campos obrigatórios do formulário."
              },
              {
                "key": "D",
                "text": "Permitir marcar uma ou mais opções visíveis."
              }
            ],
            "type": "mc",
            "id": "prog3-13",
            "answer": "D",
            "explanation": "TCheckGroup permite várias escolhas visíveis."
          },
          {
            "number": 14,
            "prompt": "Qual é a diferença entre `TCombo`, `TCheckGroup` e `TMultiSearch`?",
            "options": [
              {
                "key": "A",
                "text": "Combo: uma escolha; CheckGroup: várias; MultiSearch: pesquisa."
              },
              {
                "key": "B",
                "text": "Combo: várias; CheckGroup: uma; MultiSearch: nenhuma."
              },
              {
                "key": "C",
                "text": "Todos permitem apenas uma escolha por vez."
              },
              {
                "key": "D",
                "text": "Todos servem apenas para exibir textos longos."
              }
            ],
            "type": "mc",
            "id": "prog3-14",
            "answer": "A",
            "explanation": "Combo: uma; CheckGroup: várias; MultiSearch: pesquisa."
          },
          {
            "number": 15,
            "prompt": "Qual é a finalidade dos componentes `TDate` e `TTime`?",
            "options": [
              {
                "key": "A",
                "text": "Exibir indicadores de progresso entre etapas."
              },
              {
                "key": "B",
                "text": "Validar endereços de e-mail e campos obrigatórios."
              },
              {
                "key": "C",
                "text": "Facilitar a entrada de datas e horários."
              },
              {
                "key": "D",
                "text": "Criar listas de seleção com múltiplos itens."
              }
            ],
            "type": "mc",
            "id": "prog3-15",
            "answer": "C",
            "explanation": "TDate e TTime formatam data e hora."
          },
          {
            "number": 16,
            "prompt": "Para que serve o componente `TArrowStep` nas cinco páginas?",
            "options": [
              {
                "key": "A",
                "text": "Validar a máscara de telefone e de data."
              },
              {
                "key": "B",
                "text": "Mostrar a sequência de etapas e o progresso."
              },
              {
                "key": "C",
                "text": "Guardar os dados do formulário na sessão."
              },
              {
                "key": "D",
                "text": "Criar tabelas e índices no banco de dados."
              }
            ],
            "type": "mc",
            "id": "prog3-16",
            "answer": "B",
            "explanation": "TArrowStep mostra etapas e progresso."
          },
          {
            "number": 17,
            "prompt": "Qual é a função do método `setCurrentKey()` no `TArrowStep`?",
            "options": [
              {
                "key": "A",
                "text": "Definir o formato de data exibido ao usuário."
              },
              {
                "key": "B",
                "text": "Armazenar o formulário na sessão do usuário."
              },
              {
                "key": "C",
                "text": "Definir a etapa atual e destacá-la no indicador."
              },
              {
                "key": "D",
                "text": "Validar o campo obrigatório antes de avançar."
              }
            ],
            "type": "mc",
            "id": "prog3-17",
            "answer": "C",
            "explanation": "setCurrentKey destaca a etapa atual."
          },
          {
            "number": 18,
            "prompt": "Qual é a finalidade do método `addFields()`?",
            "options": [
              {
                "key": "A",
                "text": "Criar uma nova instância da classe TPage."
              },
              {
                "key": "B",
                "text": "Recuperar os dados gravados na sessão."
              },
              {
                "key": "C",
                "text": "Definir a máscara de um campo de telefone."
              },
              {
                "key": "D",
                "text": "Adicionar e organizar rótulos e campos no formulário."
              }
            ],
            "type": "mc",
            "id": "prog3-18",
            "answer": "D",
            "explanation": "addFields organiza rótulos e campos."
          },
          {
            "number": 19,
            "prompt": "O que significa a instrução `$campo->setSize('100%')`?",
            "options": [
              {
                "key": "A",
                "text": "Configura a largura para ocupar o espaço disponível."
              },
              {
                "key": "B",
                "text": "Define o valor inicial do campo como 100."
              },
              {
                "key": "C",
                "text": "Limita o campo a 100 caracteres digitados."
              },
              {
                "key": "D",
                "text": "Aplica uma máscara de percentual ao campo."
              }
            ],
            "type": "mc",
            "id": "prog3-19",
            "answer": "A",
            "explanation": "setSize('100%') define a largura."
          },
          {
            "number": 20,
            "prompt": "Qual é a finalidade da propriedade `placeholder`?",
            "options": [
              {
                "key": "A",
                "text": "Substituir o rótulo permanente do campo."
              },
              {
                "key": "B",
                "text": "Exibir orientação temporária dentro do campo."
              },
              {
                "key": "C",
                "text": "Validar o valor antes do envio do formulário."
              },
              {
                "key": "D",
                "text": "Definir a máscara de formatação do campo."
              }
            ],
            "type": "mc",
            "id": "prog3-20",
            "answer": "B",
            "explanation": "Placeholder orienta, mas não substitui o rótulo."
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
            "prompt": "O `TEntry` recebe texto em uma única linha.",
            "type": "tf",
            "id": "prog3-21",
            "answer": true,
            "explanation": "TEntry é para texto curto em uma linha."
          },
          {
            "number": 22,
            "prompt": "O `TText` é indicado para textos longos com várias linhas, como observações.",
            "type": "tf",
            "id": "prog3-22",
            "answer": true,
            "explanation": "TText aceita múltiplas linhas."
          },
          {
            "number": 23,
            "prompt": "O `setMask()` garante, sozinho, que o dado informado é válido.",
            "type": "tf",
            "id": "prog3-23",
            "answer": false,
            "explanation": "Máscara formata; não garante validade sozinha."
          },
          {
            "number": 24,
            "prompt": "O `setMask()` define o formato exibido ao usuário; o `setDatabaseMask()` define o formato usado pelo banco.",
            "type": "tf",
            "id": "prog3-24",
            "answer": true,
            "explanation": "Máscara de tela × máscara de banco."
          },
          {
            "number": 25,
            "prompt": "A validação no cliente é suficiente; a validação no servidor é opcional.",
            "type": "tf",
            "id": "prog3-25",
            "answer": false,
            "explanation": "A validação no servidor é indispensável; a do cliente pode ser contornada."
          },
          {
            "number": 26,
            "prompt": "O `TEmailValidator` confirma que a conta de e-mail realmente existe.",
            "type": "tf",
            "id": "prog3-26",
            "answer": false,
            "explanation": "Valida o formato, não confirma a existência da conta."
          },
          {
            "number": 27,
            "prompt": "A `TSession` mantém informações associadas ao usuário entre requisições.",
            "type": "tf",
            "id": "prog3-27",
            "answer": true,
            "explanation": "Sessão mantém dados entre requisições."
          },
          {
            "number": 28,
            "prompt": "O `TSession::delValue()` remove o valor associado a uma chave.",
            "type": "tf",
            "id": "prog3-28",
            "answer": true,
            "explanation": "delValue remove o valor da chave."
          },
          {
            "number": 29,
            "prompt": "O `getData()` preenche os campos; o `setData()` recupera os valores.",
            "type": "tf",
            "id": "prog3-29",
            "answer": false,
            "explanation": "É o contrário: getData recupera; setData preenche."
          },
          {
            "number": 30,
            "prompt": "Uma interface Wizard conduz o usuário por etapas até concluir uma tarefa.",
            "type": "tf",
            "id": "prog3-30",
            "answer": true,
            "explanation": "Wizard é uma sequência de etapas."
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
            "prompt": "Qual é a principal vantagem de usar um framework no desenvolvimento?",
            "type": "short",
            "id": "prog3-31",
            "answer": "Reutilizar componentes e estruturas prontas, padronizando o código e reduzindo o tempo de desenvolvimento e manutenção."
          },
          {
            "number": 32,
            "prompt": "O que significa `class atendimento1 extends TPage`?",
            "type": "short",
            "id": "prog3-32",
            "answer": "A classe `atendimento1` herda da classe `TPage`, podendo usar seus recursos e comportamentos para construir uma página do sistema."
          },
          {
            "number": 33,
            "prompt": "Para que serve `parent::__construct()`?",
            "type": "short",
            "id": "prog3-33",
            "answer": "Executar o construtor da classe pai, inicializando a estrutura herdada de `TPage` antes da configuração da página."
          },
          {
            "number": 34,
            "prompt": "Diferencie `TEntry`, `TText` e `TCombo`.",
            "type": "short",
            "id": "prog3-34",
            "answer": "`TEntry` recebe texto curto em uma linha; `TText` permite textos com várias linhas, como observações; `TCombo` apresenta uma lista de opções para selecionar um único valor."
          },
          {
            "number": 35,
            "prompt": "Diferencie `TCombo`, `TCheckGroup` e `TMultiSearch`.",
            "type": "short",
            "id": "prog3-35",
            "answer": "`TCombo` permite uma escolha única; `TCheckGroup` permite marcar várias opções visíveis; `TMultiSearch` permite pesquisar e selecionar múltiplos itens."
          },
          {
            "number": 36,
            "prompt": "Para que servem o `TArrowStep` e o `setCurrentKey()`?",
            "type": "short",
            "id": "prog3-36",
            "answer": "`TArrowStep` exibe a sequência de etapas e o progresso; `setCurrentKey()` define a chave da etapa atual e a destaca no indicador."
          },
          {
            "number": 37,
            "prompt": "Diferencie `setMask()` e `setDatabaseMask()`.",
            "type": "short",
            "id": "prog3-37",
            "answer": "`setMask()` define o formato apresentado ao usuário (ex.: `dd/mm/yyyy`); `setDatabaseMask()` define o formato usado na representação para o banco (ex.: `yyyy-mm-dd`)."
          },
          {
            "number": 38,
            "prompt": "Diferencie validação no cliente e validação no servidor.",
            "type": "short",
            "id": "prog3-38",
            "answer": "A validação no cliente ocorre no navegador e dá retorno rápido; a validação no servidor ocorre no backend e é indispensável, pois a do navegador pode ser contornada."
          },
          {
            "number": 39,
            "prompt": "Diferencie `TSession::setValue()`, `getValue()` e `delValue()`.",
            "type": "short",
            "id": "prog3-39",
            "answer": "`setValue()` armazena um valor associado a uma chave; `getValue()` recupera esse valor; `delValue()` remove o valor associado à chave."
          },
          {
            "number": 40,
            "prompt": "Diferencie `getData()` e `setData()` em um formulário.",
            "type": "short",
            "id": "prog3-40",
            "answer": "`getData()` recupera os valores dos campos; `setData()` preenche os campos com os dados fornecidos, por exemplo os recuperados da sessão."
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
            "prompt": "Explique o papel do PHP e do Adianti Framework no sistema, e a vantagem de usar um framework.",
            "type": "disc",
            "id": "prog3-41",
            "answer": "O PHP executa a lógica da aplicação no servidor, constrói formulários, processa dados e controla navegação e persistência. O Adianti Framework fornece componentes e estruturas prontas para as páginas. A vantagem do framework é reutilizar componentes, padronizar o código e reduzir tempo de desenvolvimento e manutenção."
          },
          {
            "number": 42,
            "prompt": "Explique herança, `extends TPage`, `__construct()` e `parent::__construct()` no projeto.",
            "type": "disc",
            "id": "prog3-42",
            "answer": "Herança permite que uma classe reaproveite atributos e métodos de outra. `class atendimento1 extends TPage` faz `atendimento1` herdar de `TPage`, que representa uma página da aplicação. `__construct()` é o construtor, executado ao instanciar o objeto, e inicializa os componentes da página. `parent::__construct()` executa o construtor da classe pai antes da configuração da página."
          },
          {
            "number": 43,
            "prompt": "Explique os componentes `TEntry`, `TText`, `TCombo`, `TCheckGroup`, `TMultiSearch`, `TDate` e `TTime`, com exemplos de uso.",
            "type": "disc",
            "id": "prog3-43",
            "answer": "`TEntry`: texto curto em uma linha (nome, telefone, e-mail). `TText`: texto longo em várias linhas (observações). `TCombo`: lista com uma única escolha. `TCheckGroup`: várias caixas de seleção visíveis, com uma ou mais marcadas. `TMultiSearch`: pesquisa e seleção de múltiplos itens. `TDate` e `TTime`: entrada de datas e horários, com formatos configuráveis."
          },
          {
            "number": 44,
            "prompt": "Explique o `TArrowStep`, o `setCurrentKey()`, o `addFields()` e o `setSize()` na construção das cinco etapas.",
            "type": "disc",
            "id": "prog3-44",
            "answer": "`TArrowStep` mostra visualmente a sequência das cinco etapas e o progresso. `setCurrentKey()` define a etapa atual e a destaca. `addFields()` adiciona e organiza rótulos e campos no formulário, estruturando linhas e colunas. `setSize('100%')` faz o componente ocupar toda a largura disponível no contêiner."
          },
          {
            "number": 45,
            "prompt": "Explique validação no cliente × servidor, `TRequiredValidator`, `TEmailValidator` e o papel das máscaras.",
            "type": "disc",
            "id": "prog3-45",
            "answer": "A validação no cliente roda no navegador e dá retorno rápido, mas pode ser contornada. A validação no servidor roda no backend e é indispensável. `TRequiredValidator` verifica se um campo obrigatório foi preenchido; `TEmailValidator` verifica o formato do e-mail, mas não confirma a existência da conta. Máscaras como `setMask()` formatam a entrada, mas não garantem sozinhas a validade do dado."
          },
          {
            "number": 46,
            "prompt": "Explique sessão, `TSession` e os métodos `setValue()`, `getValue()` e `delValue()`. Por que usar sessão no cadastro em cinco etapas?",
            "type": "disc",
            "id": "prog3-46",
            "answer": "Sessão é um mecanismo que mantém informações associadas ao usuário entre requisições. `TSession` preserva temporariamente os dados preenchidos durante a navegação entre as cinco etapas, permitindo recuperar e revisar as informações. `setValue()` armazena, `getValue()` recupera e `delValue()` remove o valor associado a uma chave."
          },
          {
            "number": 47,
            "prompt": "Explique por que o cadastro foi dividido em cinco etapas e o que é uma interface Wizard.",
            "type": "disc",
            "id": "prog3-47",
            "answer": "O cadastro foi dividido em cinco etapas para organizar as informações em grupos lógicos, facilitar o preenchimento e a revisão e evitar que o usuário lide com todos os campos de uma vez. Uma interface Wizard conduz o usuário por uma sequência de etapas até a conclusão da tarefa, como o cadastro de atendimento."
          },
          {
            "number": 48,
            "prompt": "Explique usabilidade e por que usar indicador de progresso, agrupar campos e escolher componentes adequados.",
            "type": "disc",
            "id": "prog3-48",
            "answer": "Usabilidade é permitir que o usuário realize tarefas com eficácia, eficiência e satisfação em determinado contexto. O indicador de progresso mostra onde o usuário está e o que falta; agrupar campos relacionados cria organização lógica e ajuda a compreender o contexto; escolher o componente adequado facilita o preenchimento e reduz erros."
          },
          {
            "number": 49,
            "prompt": "Explique por que padronizar a interface, usar botões com nomes claros e identificar campos obrigatórios.",
            "type": "disc",
            "id": "prog3-49",
            "answer": "Padronizar a interface facilita o aprendizado, torna a navegação previsível e permite reconhecer componentes e funções. Botões “Anterior”, “Próximo” e “Concluir” devem ser claros para que o usuário entenda a ação antes de clicar. Identificar campos obrigatórios informa quais dados são indispensáveis; o asterisco ajuda, mas não substitui a validação no código."
          },
          {
            "number": 50,
            "prompt": "Explique a importância de conhecer o público-alvo antes de desenvolver a interface.",
            "type": "disc",
            "id": "prog3-50",
            "answer": "Conhecer o público-alvo permite adequar a interface às necessidades, habilidades e dificuldades dos usuários, tornando o sistema mais intuitivo, acessível e eficiente."
          }
        ]
      }
    ]
  }
};
