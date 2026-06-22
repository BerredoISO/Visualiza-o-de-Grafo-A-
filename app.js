window.addEventListener("DOMContentLoaded", async () => {

    const origem = document.getElementById("origem");
    const destino = document.getElementById("destino");
    const btn = document.getElementById("btnCalcular");

    if (!origem || !destino || !btn) {
        console.error("Elementos não encontrados no HTML");
        return;
    }

    try {

        // Carrega cidades
        const cidades = await getCidades();

        cidades.forEach(cidade => {

            origem.innerHTML += `
                <option value="${cidade}">
                    ${cidade}
                </option>
            `;

            destino.innerHTML += `
                <option value="${cidade}">
                    ${cidade}
                </option>
            `;

        });

        // Carrega grafo
        const grafo = await getGrafo();
        renderGraph(grafo);

    } catch (erro) {

        console.error("Erro ao carregar dados:", erro);

    }

    // Evento do botão calcular
    btn.addEventListener("click", async () => {

        const origemVal = origem.value;
        const destinoVal = destino.value;

        if (!origemVal || !destinoVal) {

            alert("Selecione origem e destino.");
            return;

        }

        try {

            const res = await calcularRota(
                origemVal,
                destinoVal
            );

            // Destaca rota no grafo
            highlightRoute(res.caminho);

            // Atualiza card de resultado
            atualizarResultado(
                origemVal,
                destinoVal,
                res
            );

        } catch (erro) {

            console.error("Erro ao calcular rota:", erro);

        }

    });

    // Botão limpar (se existir)
    const btnLimpar = document.querySelector(".secondary");

    if (btnLimpar) {

        btnLimpar.addEventListener("click", () => {

            origem.selectedIndex = 0;
            destino.selectedIndex = 0;

            document.getElementById("origemResult").textContent = "-";
            document.getElementById("destinoResult").textContent = "-";
            document.getElementById("distancia").textContent = "-";
            document.getElementById("algoritmo").textContent = "A*";
            document.getElementById("qtdCidades").textContent = "-";

            document.getElementById("caminhoTags").innerHTML = "";

            // Remove destaque da rota
            if (typeof resetGraph === "function") {
                resetGraph();
            }

        });

    }

});

function atualizarResultado(origem, destino, resultado) {

    document.getElementById("origemResult").textContent =
        origem;

    document.getElementById("destinoResult").textContent =
        destino;

    document.getElementById("distancia").textContent =
        `${resultado.distancia_total} km`;

    document.getElementById("algoritmo").textContent =
        resultado.algoritmo;

    document.getElementById("qtdCidades").textContent =
        `${resultado.caminho.length} visitadas`;

    const caminhoTags =
        document.getElementById("caminhoTags");

    caminhoTags.innerHTML = "";

    resultado.caminho.forEach(cidade => {

        caminhoTags.innerHTML += `
            <div class="tag">
                ${cidade}
            </div>
        `;

    });

}