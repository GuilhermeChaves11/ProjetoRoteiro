// Função para abrir o modal com o lugar específico
function abrir(idLugar) {
    document.getElementById('modal-container').style.display = 'block';
    
    // Esconder todos os conteúdos primeiro
    const boxes = document.querySelectorAll('.lugar-box');
    boxes.forEach(box => box.style.display = 'none');
    
    // Mostrar apenas o selecionado
    document.getElementById(idLugar).style.display = 'block';
}

// Função para fechar o modal
function fechar() {
    document.getElementById('modal-container').style.display = 'none';
}

// Fechar modal ao clicar fora dele
window.onclick = function(event) {
    let modal = document.getElementById('modal-container');
    if (event.target == modal) {
        fechar();
    }
}

// Filtro de Pesquisa simples
function filtrar() {
    let input = document.getElementById('mainSearch').value.toLowerCase();
    let cards = document.querySelectorAll('.lugar-card');
    
    cards.forEach(card => {
        let nome = card.querySelector('h3').innerText.toLowerCase();
        if (nome.includes(input)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}