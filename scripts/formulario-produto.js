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

// Exibir o ano atual
const anoAtual = new Date().getFullYear();

document.getElementById("anoatual").textContent = anoAtual;

// Exibir a última modificação do documento
const ultimaModificacao = document.lastModified;

document.getElementById("ultimaModificacao").textContent =
    `Última modificação: ${ultimaModificacao}`;