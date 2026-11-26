document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const resultsPanel = document.getElementById('search-results-panel');

    if (!searchInput || !resultsPanel) return;

    let timeout;
    const renderMessage = (message) => {
        resultsPanel.replaceChildren();
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.textContent = message;
        resultsPanel.appendChild(item);
        resultsPanel.classList.remove('hidden');
    };

    searchInput.addEventListener('input', () => {
        window.clearTimeout(timeout);
        const query = searchInput.value.trim();

        if (query.length < 3) {
            resultsPanel.classList.add('hidden');
            resultsPanel.replaceChildren();
            return;
        }

        timeout = window.setTimeout(async () => {
            try {
                const url = new URL(searchInput.dataset.searchUrl, window.location.origin);
                url.searchParams.set('term', query);
                const response = await fetch(url);
                if (!response.ok) throw new Error(`Busca retornou HTTP ${response.status}`);
                const results = await response.json();

                resultsPanel.replaceChildren();
                if (!results.length) {
                    renderMessage('Nenhum resultado encontrado.');
                    return;
                }

                results.forEach((result) => {
                    const link = document.createElement('a');
                    link.className = 'search-result-item block text-slate-700 hover:bg-slate-50';
                    link.href = result.detail_url;
                    link.textContent = result.tipo === 'processo'
                        ? `Processo: ${result.nome || 'Sem número'}`
                        : result.nome;
                    resultsPanel.appendChild(link);
                });
                resultsPanel.classList.remove('hidden');
            } catch (error) {
                console.error('Não foi possível realizar a busca:', error);
                renderMessage('Não foi possível realizar a busca.');
            }
        }, 350);
    });

    document.addEventListener('click', (event) => {
        if (!resultsPanel.contains(event.target) && event.target !== searchInput) {
            resultsPanel.classList.add('hidden');
        }
    });
});
