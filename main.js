const $ = id => document.getElementById(id);

// Inicialização de dados
let roteiro = JSON.parse(localStorage.getItem('r')) || [];
let favoritos = JSON.parse(localStorage.getItem('f')) || [];

// FUNÇÃO GLOBAL DE SALVAMENTO
const salvar = (k, d) => { 
    localStorage.setItem(k, JSON.stringify(d)); 
    atualizarUI(); 
};

const atualizarUI = () => {
    // Renderizar Carrinho
    const cartList = $('cart-items');
    if (cartList) {
        cartList.innerHTML = roteiro.length ? roteiro.map((it, i) => `
            <div class="cart-item">
                <span>${it.nome}</span>
                <span>${it.preco.toFixed(2)}€</span>
                <button onclick="removerDoRoteiro(${i})">🗑️</button>
            </div>`).join('') : "<p>O roteiro está vazio</p>";
    }

    // Renderizar Favoritos
    const favList = $('fav-items-list');
    if (favList) {
        favList.innerHTML = favoritos.length ? favoritos.map(f => `
            <div class="cart-item">
                <span>${f}</span>
                <button onclick="removerFavorito('${f}')">🗑️</button>
            </div>`).join('') : "<p>Sem favoritos</p>";
    }

    // Atualizar Contadores e Totais
    if ($('cart-total')) $('cart-total').innerText = roteiro.reduce((a, b) => a + b.preco, 0).toFixed(2) + "€";
    if ($('cart-count')) $('cart-count').innerText = roteiro.length;
    if ($('fav-count')) $('fav-count').innerText = favoritos.length;

    // Sincronizar ícones de estrela nas cards
    document.querySelectorAll('.card').forEach(c => {
        const titulo = c.querySelector('h3')?.innerText;
        c.querySelector('.fav-icon')?.classList.toggle('active', favoritos.includes(titulo));
    });
};

// --- FUNÇÕES DE AÇÃO ---

function adicionarAoRoteiro(nome, preco) {
    roteiro.push({ nome, preco: parseFloat(preco) });
    salvar('r', roteiro);
    $('cart-drawer')?.classList.add('active');
}

const removerDoRoteiro = i => { roteiro.splice(i, 1); salvar('r', roteiro); };

function toggleFavorito(el, n) {
    if (favoritos.includes(n)) {
        favoritos = favoritos.filter(f => f !== n);
        el.classList.remove('active');
    } else {
        favoritos.push(n);
        el.classList.add('active');
    }
    salvar('f', favoritos);
}

const removerFavorito = n => { 
    favoritos = favoritos.filter(f => f !== n); 
    salvar('f', favoritos); 
};

// --- CONTROLO DA INTERFACE (DOM LOADED) ---

document.addEventListener('DOMContentLoaded', () => {
    atualizarUI();

        // Procura o botão de checkout e garante que ele tem a função de clique
const btnCheckout = document.querySelector('.cart-footer .btn-card');
if (btnCheckout) {
    btnCheckout.onclick = () => {
        if (roteiro.length > 0) {
            window.location.href = 'checkout.html';
        } else {
            alert("O seu roteiro está vazio!");
        }
    };
}
    // Abrir/Fechar Carrinho
    if ($('cart-btn')) $('cart-btn').onclick = (e) => { e.preventDefault(); $('cart-drawer').classList.toggle('active'); };
    if ($('close-cart')) $('close-cart').onclick = () => $('cart-drawer').classList.remove('active');

    // Abrir/Fechar Favoritos
    if ($('fav-btn-nav')) $('fav-btn-nav').onclick = (e) => { e.preventDefault(); $('fav-drawer').classList.toggle('active'); };
    if ($('close-fav')) $('close-fav').onclick = () => $('fav-drawer').classList.remove('active');

    // Dark Mode
    if ($('mode-btn')) $('mode-btn').onclick = () => {
        document.body.classList.toggle('dark-mode');
        $('mode-btn').innerText = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
    };
});