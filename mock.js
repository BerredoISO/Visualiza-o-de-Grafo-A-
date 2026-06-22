console.log("MOCK CARREGADO");

const MOCK_CIDADES = [
  "Imperatriz",
  "Açailândia",
  "Santa Inês",
  "São Luís",
  "Bacabal",
  "Caxias",
  "Timon",
  "Pinheiro"
];

const MOCK_GRAFO = {
  nodes: MOCK_CIDADES.map(c => ({ id: c })),

  edges: [
    { source: "Imperatriz", target: "Açailândia", distance: 120 },
    { source: "Açailândia", target: "Santa Inês", distance: 200 },
    { source: "Santa Inês", target: "São Luís", distance: 180 },
    { source: "Imperatriz", target: "Bacabal", distance: 260 },
    { source: "Bacabal", target: "São Luís", distance: 220 },
    { source: "Caxias", target: "Timon", distance: 70 },
    { source: "Timon", target: "São Luís", distance: 330 },
    { source: "Pinheiro", target: "São Luís", distance: 200 }
  ]
};

function getCidades() {
  return Promise.resolve(MOCK_CIDADES);
}

function getGrafo() {
  return Promise.resolve(MOCK_GRAFO);
}

function calcularRota(origem, destino) {

  const rotas = {
    "Imperatriz-São Luís": {
      distancia_total: 500,
      caminho: ["Imperatriz", "Açailândia", "Santa Inês", "São Luís"]
    },

    "Imperatriz-Bacabal": {
      distancia_total: 380,
      caminho: ["Imperatriz", "Bacabal"]
    },

    "Caxias-São Luís": {
      distancia_total: 400,
      caminho: ["Caxias", "Timon", "São Luís"]
    }
  };

  const key = `${origem}-${destino}`;

  return Promise.resolve({
    algoritmo: "A* (simulado)",
    origem,
    destino,
    ...(rotas[key] || {
      distancia_total: 999,
      caminho: [origem, destino]
    })
  });
}