
// Lista de produtos da gráfica
const produtos = [
    { id: "cartao-visita", nome: "Cartão de visita" },
    { id: "papel-timbrado", nome: "Papel timbrado" },
    { id: "panfleto", nome: "Panfleto" },
    { id: "flyer", nome: "Flyer" },
    { id: "cartaz", nome: "Cartaz" },
    { id: "folder", nome: "Folder" },
    { id: "bloco-anotacoes", nome: "Bloco de anotações" },
    { id: "convite", nome: "Convite personalizado" },
    { id: "adesivo", nome: "Adesivo personalizado" },
    { id: "etiqueta", nome: "Etiqueta" },
    { id: "calendario", nome: "Calendário personalizado" },
    { id: "banner", nome: "Banner impresso" }
];

// Seleciona o campo de produtos
const campoProduto = document.querySelector("#produto");

// Cria as opções dinamicamente
produtos.forEach((produto) => {
    const opcao = document.createElement("option");

    opcao.value = produto.id;
    opcao.textContent = produto.nome;

    campoProduto.appendChild(opcao);
});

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

// Ano atual
document.querySelector("#anoatual").textContent =
    new Date().getFullYear();

// Última modificação
document.querySelector("#ultimaModificacao").textContent =
    `Última modificação: ${document.lastModified}`;
