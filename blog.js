const conteudos = {
    'Digital': "Madeira: O melhor destino para Nómadas Digitais em 2026.",
    'Gastronomia': "A doçura do Mel de Cana e a frescura da Lapas Grelhadas."
};

function lerArtigo(id) {
    if($('modalBlog')) {
        $('artigo-titulo').innerText = id;
        $('artigo-corpo').innerText = conteudos[id] || "Conteúdo em breve...";
        $('modalBlog').style.display = "block";
    }
}

const fecharBlog = () => $('modalBlog').style.display = "none";