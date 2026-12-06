

const parametros = new URLSearchParams(window.location.search);

// Confere se a página foi acessada após o envio do formulário
const cursos = parametros.get("curso");
const classificacao = parametros.get("classificacao");
const data = parametros.get("data");

if (cursos && classificacao && data) {
    let contador = Number(localStorage.getItem("totalAvaliacoes")) || 0;

    contador++;

    localStorage.setItem("totalAvaliacoes", contador);

    document.querySelector("#contador").textContent = contador;
}


// Exibir o ano atual
const anoAtual = new Date().getFullYear();

document.getElementById("anoatual").textContent = anoAtual;

// Exibir a última modificação do documento
const ultimaModificacao = document.lastModified;

document.getElementById("ultimaModificacao").textContent =
    `Última modificação: ${ultimaModificacao}`;