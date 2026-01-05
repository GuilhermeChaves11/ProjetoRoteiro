const $ = id => document.getElementById(id);
let roteiro = JSON.parse(localStorage.getItem('r')) || [];

const renderizarCheckout = () => {
    // Certifica-te que o ID no teu HTML é 'container-itinerario'
    const containerItinerario = $('container-itinerario'); 
    const totalBotao = $('btn-pagar-texto'); 

    if (roteiro.length === 0) {
        if (containerItinerario) {
            containerItinerario.innerHTML = "<p class='empty-msg'>O seu roteiro está vazio.</p>";
        }
        if (totalBotao) totalBotao.innerText = "Confirmar e Pagar 0.00€";
        return;
    }

    if (containerItinerario) {
        // Mapeia o roteiro para o novo formato de Timeline
        containerItinerario.innerHTML = roteiro.map((item, index) => `
            <div class="itinerary-node ${index === 0 ? 'active' : ''}">
                <div class="node-time">09:30<br>AM</div>
                <div class="node-dot"></div>
                <div class="node-content">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="status-badge">${index === 0 ? 'PRÓXIMO' : 'AGENDADO'}</span>
                        <small style="color: #94a3b8; font-weight: 600;">DIA ${index + 1}</small>
                    </div>
                    <h4 style="margin: 10px 0; color: #1e293b;">${item.nome}</h4>
                    <div class="node-details">
                        <div class="detail-item">
                            <strong>Local de Encontro</strong>
                            <p>Marina do Funchal / Cais 8</p>
                        </div>
                        <div class="detail-item">
                            <strong>Preparação</strong>
                            <p>Chegar 15 min antes do início.</p>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Atualizar o valor no botão de pagamento
    if (totalBotao) {
        const total = roteiro.reduce((acc, item) => acc + item.preco, 0);
        totalBotao.innerText = `Confirmar e Pagar ${total.toFixed(2)}€`;
    }
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', renderizarCheckout);