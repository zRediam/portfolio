// Seleciona o botão do modo noturno
const btnTema = document.getElementById("btnTema");

// Adiciona o evento de clique
btnTema.addEventListener("click", function () {

    // Adiciona ou remove a classe dark-mode
    document.body.classList.toggle("dark-mode");

    // Verifica se o modo noturno está ativado
    const modoNoturno = document.body.classList.contains("dark-mode");

    // Altera o texto e o ícone do botão
    if (modoNoturno) {
        btnTema.innerHTML = '<i class="bi bi-sun-fill"></i> Modo Claro';
    } else {
        btnTema.innerHTML = '<i class="bi bi-moon-fill"></i> Modo Noturno';
    }
});
