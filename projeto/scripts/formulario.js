const cursos = [
    {
        id: "html",
        nome: "HTML",
        classificacaomedia: 0
    },
    {
        id: "css",
        nome: "CSS",
        classificacaomedia: 0
    },
    {
        id: "javascript",
        nome: "JavaScript",
        classificacaomedia: 0
    }
];

// Seleciona o campo de cursos
const campoCurso = document.querySelector("#curso");

// Cria as opções dinamicamente
cursos.forEach((curso) => {
    const opcao = document.createElement("option");

    opcao.value = curso.id;
    opcao.textContent = curso.nome;

    campoCurso.appendChild(opcao);
});

// Menu de navegação

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector(".navigation");

// Abrir e fechar o menu
menuButton.addEventListener("click", () => {

    navigation.classList.toggle("active");

    const menuAberto = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", menuAberto);

    menuButton.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

    menuButton.textContent = menuAberto ? "✕" : "☰";
});

// Fechar menu ao clicar em um link
const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");

        menuButton.textContent = "☰";

    });

});

// Exibir o ano atual
const anoAtual = new Date().getFullYear();

document.getElementById("anoatual").textContent = anoAtual;

// Exibir a última modificação do documento
const ultimaModificacao = document.lastModified;

document.getElementById("ultimaModificacao").textContent =
    `Última modificação: ${ultimaModificacao}`;