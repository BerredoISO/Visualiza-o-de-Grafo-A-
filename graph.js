let network;
let nodes;
let edges;

window.renderGraph = function(data) {

    nodes = new vis.DataSet([
        {
            id: "Imperatriz",
            label: "Imperatriz",
            x: -700,
            y: 150
        },
        {
            id: "Açailândia",
            label: "Açailândia",
            x: -400,
            y: 0
        },
        {
            id: "Santa Inês",
            label: "Santa Inês",
            x: -80,
            y: 120
        },
        {
            id: "Bacabal",
            label: "Bacabal",
            x: 120,
            y: -80
        },
        {
            id: "São Luís",
            label: "São Luís",
            x: 500,
            y: -250
        },
        {
            id: "Pedreiras",
            label: "Pedreiras",
            x: 300,
            y: 20
        },
        {
            id: "Caxias",
            label: "Caxias",
            x: 620,
            y: 260
        },
        {
            id: "Timon",
            label: "Timon",
            x: 900,
            y: 20
        }
    ].map(node => ({
        ...node,

        shape: "dot",

        size: 38,

        color: {
            background: "#FFFFFF",
            border: "#D9DEE5",

            highlight: {
                background: "#FFFFFF",
                border: "#D9DEE5"
            },

            hover: {
                background: "#FFFFFF",
                border: "#D9DEE5"
            }
        },

        borderWidth: 2,

        font: {
            size: 18,
            color: "#0F172A",
            face: "Inter",
            bold: true
        },

        shadow: {
            enabled: true,
            color: "rgba(0,0,0,.12)",
            size: 15,
            x: 0,
            y: 6
        }
    })));

    edges = new vis.DataSet(
        data.edges.map((e, i) => ({
            id: i,

            from: e.source,
            to: e.target,

            label: `${e.distance}`,

            width: 2,

            color: {
                color: "#D7DCE3",
                highlight: "#D7DCE3",
                hover: "#D7DCE3"
            },

            smooth: {
                enabled: false
            },

            font: {
                size: 16,
                color: "#64748B",
                face: "JetBrains Mono",
                background: "#FFFFFF",
                strokeWidth: 0
            }
        }))
    );

    const container = document.getElementById("graph");

    const options = {

        physics: false,

        interaction: {
            dragNodes: false,
            dragView: true,
            zoomView: true
        },

        nodes: {
            shape: "dot"
        },

        edges: {
            smooth: false
        },

        layout: {
            improvedLayout: false
        }
    };

    network = new vis.Network(
        container,
        {
            nodes,
            edges
        },
        options
    );

    network.fit({
        animation: true
    });
};

window.highlightRoute = function(path) {

    resetGraph();

    for (let i = 0; i < path.length - 1; i++) {

        const origem = path[i];
        const destino = path[i + 1];

        edges.forEach(edge => {

            const rotaDireta =
                edge.from === origem &&
                edge.to === destino;

            const rotaInversa =
                edge.from === destino &&
                edge.to === origem;

            if (rotaDireta || rotaInversa) {

                edges.update({
                    id: edge.id,

                    width: 6,

                    color: {
                        color: "#FF4D4F"
                    },

                    shadow: {
                        enabled: true,
                        color: "rgba(255,77,79,.35)",
                        size: 12
                    }
                });
            }
        });
    }

    path.forEach(cidade => {

        nodes.update({

            id: cidade,

            color: {

                background: "#27C56C",

                border: "#1AA75A",

                highlight: {
                    background: "#27C56C",
                    border: "#1AA75A"
                },

                hover: {
                    background: "#27C56C",
                    border: "#1AA75A"
                }
            },

            borderWidth: 5,

            font: {
                color: "#FFFFFF",
                size: 18,
                face: "Inter",
                bold: true
            },

            shadow: {
                enabled: true,
                color: "rgba(39,197,108,.35)",
                size: 22,
                x: 0,
                y: 0
            }
        });

    });

};

window.resetGraph = function() {

    edges.forEach(edge => {

        edges.update({
            id: edge.id,

            width: 2,

            color: {
                color: "#D7DCE3"
            },

            shadow: false
        });

    });

    nodes.forEach(node => {

        nodes.update({

            id: node.id,

            color: {

                background: "#FFFFFF",

                border: "#D9DEE5",

                highlight: {
                    background: "#FFFFFF",
                    border: "#D9DEE5"
                },

                hover: {
                    background: "#FFFFFF",
                    border: "#D9DEE5"
                }
            },

            borderWidth: 2,

            font: {
                color: "#0F172A",
                size: 18,
                face: "Inter"
            },

            shadow: {
                enabled: true,
                color: "rgba(0,0,0,.12)",
                size: 15,
                x: 0,
                y: 6
            }
        });

    });

};