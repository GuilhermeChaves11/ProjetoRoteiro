function abrirSessao(id, element) {
    let panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => pane.classList.remove('active'));

    let menuItems = document.querySelectorAll('.sidebar-menu li');
    menuItems.forEach(item => item.classList.remove('active'));

    document.getElementById(id).classList.add('active');
    element.classList.add('active');
}

function salvarConfig() {
    alert("Alterações guardadas com sucesso!");
}

const modeBtn = document.getElementById('mode-btn');
modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    modeBtn.innerText = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
});