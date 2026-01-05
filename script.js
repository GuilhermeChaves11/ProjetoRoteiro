const $ = id => document.getElementById(id);
const bancoAtividades = [
    { nome: "Canyoning Ribeiro Frio", preco: 60 },
    { nome: "Observação de Baleias", preco: 35 },
    { nome: "Passeio de Jipe 4x4", preco: 45 },
    { nome: "Mergulho no Garajau", preco: 50 },
    { nome: "Noite de Fado & Jantar", preco: 40 },
    { nome: "Levada das 25 Fontes", preco: 25 }
];

let sugerido = [];

function gerarRoteiroAutomatico() {
    const n = $('dias-input').value;
    if (n < 1 || n > 5) return alert("Escolha entre 1 e 5 dias.");

    // Sorteia as atividades
    sugerido = [...bancoAtividades].sort(() => .5 - Math.random()).slice(0, n);

    $('lista-atividades-geradas').innerHTML = sugerido.map((a, i) => `
        <div class="dia-card-premium">
            <h4>DIA ${i + 1}</h4>
            <p class="nome-ativ">${a.nome}</p>
            <small class="preco-ativ">${a.preco}€</small>
        </div>`).join('');

    $('resultado-gerador').style.display = "block";
    $('resultado-gerador').scrollIntoView({ behavior: 'smooth' });
}

// ESTA FUNÇÃO FOI CORRIGIDA PARA CONECTAR COM AS OUTRAS PÁGINAS
function adicionarPlanoAoCarrinho() {
    // 1. Usa a chave 'r' para ser igual ao Blog/Atividades
    const atual = JSON.parse(localStorage.getItem('r')) || [];
    
    // 2. Adiciona cada atividade sugerida ao array atual
    sugerido.forEach(a => {
        atual.push({ 
            nome: a.nome, 
            preco: a.preco 
        });
    });

    // 3. Guarda de volta na chave 'r'
    localStorage.setItem('r', JSON.stringify(atual));
    
    alert("✨ Plano adicionado ao seu roteiro global!");
    
    // 4. Redireciona para o checkout onde estão os itens das outras páginas
    window.location.href = 'checkout.html';
}

// Botão de Modo Escuro
const modeBtn = $('mode-btn');
if (modeBtn) modeBtn.onclick = () => {
    document.body.classList.toggle('dark-mode');
    modeBtn.innerText = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
};

// Pesquisa
const pesquisar = () => {
    const q = $('main-search').value;
    alert(q ? "A procurar: " + q : "Insira algo.");
};

// Fechar modal ao clicar fora
window.onclick = (e) => { 
    if (e.target == $('cart-sidebar')) $('cart-sidebar').style.display = "none"; 
};