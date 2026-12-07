

const parametros = new URLSearchParams(window.location.search);

// Confere se a página foi acessada após o envio do formulário
const produtos = parametros.get("produto");
const classificacao = parametros.get("classificacao");
const data = parametros.get("data");

if (produtos && classificacao && data) {
    let contador = Number(localStorage.getItem("totalAvaliacoes")) || 0;

    contador++;

    localStorage.setItem("totalAvaliacoes", contador);

    document.querySelector("#contador").textContent = contador;
}

// Menu de navegação

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {

    navigation.classList.toggle("active");

    const menuAberto = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", menuAberto);

    menuButton.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );
});

// Exibir o ano atual
const anoAtual = new Date().getFullYear();

document.getElementById("anoatual").textContent = anoAtual;

// Exibir a última modificação do documento
const ultimaModificacao = document.lastModified;

document.getElementById("ultimaModificacao").textContent =
    `Última modificação: ${ultimaModificacao}`;