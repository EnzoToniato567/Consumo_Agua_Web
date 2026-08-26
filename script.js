function adicionarConsumo() {
    let data = document.querySelector("#data").value;
    let peso = parseFloat(document.querySelector("#peso").value);
    let consumido = parseFloat(document.querySelector("#consumido").value);

    if (!data || isNaN(peso) || isNaN(consumido) || peso <= 0 || consumido < 0) {
        alert('Por favor, preencha todos os campos com valores válidos.');
        return;
    }

    let meta = Math.round(peso * 35);

    let registro = {
        "data": data,
        "peso": peso,
        "consumido": consumido,
        "meta": meta
    };

    let registros = localStorage.getItem("consumos");

    if (registros == null) {
        registros = [];
    } else {
        registros = JSON.parse(registros);
    }

    registros.push(registro);

    localStorage.setItem("consumos", JSON.stringify(registros));

    listarConsumos();
}

function listarConsumos() {
    let registros = localStorage.getItem("consumos");

    let tbody = document.querySelector("#history-body");
    let historySection = document.querySelector("#history-section");

    tbody.innerHTML = "";

    if (registros == null) {
        historySection.classList.add("hidden");
        return;
    }

    registros = JSON.parse(registros);

    if (registros.length === 0) {
        historySection.classList.add("hidden");
        return;
    }

    historySection.classList.remove("hidden");

    registros.forEach((registro, indice) => {
        let linha = document.createElement("tr");
        let tdData = document.createElement("td");
        let tdPeso = document.createElement("td");
        let tdConsumido = document.createElement("td");
        let tdMeta = document.createElement("td");
        let tdExcluir = document.createElement("td");

        let [ano, mes, dia] = registro.data.split("-");
        tdData.innerHTML = `${dia}/${mes}/${ano}`;
        tdPeso.innerHTML = registro.peso + " kg";
        tdConsumido.innerHTML = registro.consumido + " ml";
        tdMeta.innerHTML = registro.meta + " ml";
        tdExcluir.appendChild(removerConsumo(indice));

        linha.appendChild(tdData);
        linha.appendChild(tdPeso);
        linha.appendChild(tdConsumido);
        linha.appendChild(tdMeta);
        linha.appendChild(tdExcluir);
        tbody.appendChild(linha);
    });
}

function removerConsumo(indice) {
    let botaoExcluir = document.createElement("button");

    botaoExcluir.innerHTML = "Excluir";
    botaoExcluir.className = "btn-excluir";

    botaoExcluir.addEventListener("click", () => {
        let registros = JSON.parse(localStorage.getItem("consumos"));
        registros.splice(indice, 1);
        localStorage.setItem("consumos", JSON.stringify(registros));
        listarConsumos();
    });

    return botaoExcluir;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('add-btn').addEventListener('click', adicionarConsumo);

    let hoje = new Date().toISOString().split("T")[0];
    document.getElementById("data").value = hoje;

    listarConsumos();
});
