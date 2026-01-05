// 1. Banco de Dados das Atividades (Exemplos)
const bancoAtividades = [
    { nome: "Canyoning Ribeiro Frio", preco: 60 },
    { nome: "Observação de Baleias", preco: 35 },
    { nome: "Passeio de Jipe 4x4", preco: 45 },
    { nome: "Mergulho no Garajau", preco: 50 },
    { nome: "Noite de Fado & Jantar", preco: 40 },
    { nome: "Levada das 25 Fontes", preco: 25 }
];

let sugerido = []; // Armazena o roteiro gerado temporariamente

// 2. Filtros de Categoria
function filtrarAtiv(cat, btn) {
    // Atualiza botões
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    // Filtra os cards no HTML
    document.querySelectorAll('.card').forEach(c => {
        c.style.display = (cat === 'todos' || c.dataset.cat === cat) ? 'block' : 'none';
    });
}

// 3. Gerador Automático
function gerarRoteiroAutomatico() {
    const input = $('dias-input');
    if (!input) return;
    
    const n = input.value;
    if (n < 1 || n > 5) return alert("Escolha entre 1 e 5 dias.");

    // Seleciona atividades aleatórias sem repetir
    sugerido = [...bancoAtividades].sort(() => .5 - Math.random()).slice(0, n);

    // Renderiza na zona de resultados
    const listaUI = $('lista-atividades-geradas');
    if (listaUI) {
        listaUI.innerHTML = sugerido.map((a, i) => `
            <div class="dia-card-premium">
                <h4>DIA ${i + 1}</h4>
                <p>${a.nome}</p>
                <small>${a.preco.toFixed(2)}€</small>
            </div>`).join('');
        
        $('resultado-gerador').style.display = "block";
        $('resultado-gerador').scrollIntoView({ behavior: 'smooth' });
    }
}

// 4. Conexão com o Carrinho Global (Usa funções do main.js)
function adicionarTudoAoRoteiro() {
    if (sugerido.length === 0) return alert("Gere um roteiro primeiro!");

    // Adiciona cada item gerado à lista global 'roteiro' (que está no main.js)
    sugerido.forEach(a => {
        roteiro.push({ 
            nome: a.nome, 
            preco: parseFloat(a.preco) 
        });
    });

    // Salva na chave 'r' e atualiza a interface
    salvar('r', roteiro); 
    
    alert("✨ Roteiro adicionado com sucesso!");
    
    // Abre a gaveta do carrinho
    $('cart-drawer')?.classList.add('active'); 
}

// 5. Modal de Detalhes
function abrirPopUpAtiv(t, d, i, p) {
    if ($('modalAtiv')) {
        $('titulo-ativ').innerText = t;
        $('desc-ativ').innerText = d;
        $('inclui-ativ').innerText = i;
        $('preco-ativ').innerText = p;
        $('modalAtiv').style.display = "block";
    }
}

const fecharPopUpAtiv = () => $('modalAtiv').style.display = "none";