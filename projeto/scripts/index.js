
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
