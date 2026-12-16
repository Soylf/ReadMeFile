// Защита от XSS при вставке в innerHTML
function escapeHtml(text) {
    if (!text) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

async function fetchProducts(query) {
const response = await fetch(`php/includes/index/api_search.php?q=${encodeURIComponent(query)}`);
const items = await response.json();
renderProducts(items)
}

function renderProducts(items) {
    const container = document.getElementById('catalog-container');
    container.innerHTML = '';

    items.forEach((item) => {
        const card = `
            <div class="card">
                <div class="show">
                    <h3 class="card-name">${escapeHtml(item.title)}</h3>
                    <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.alt)}">
                </div>

                <div class="hidden">
                    <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.alt)}">
                    <p>${escapeHtml(item.description)}</p>
                </div>

                <button type="button" class="toggle-btn" onclick="closeAndOpenCard(this)">
                    Войти в Ликаона
                </button>
            </div>
        `;
        container.innerHTML += card;
    })
}

const searchInput = document.getElementById('search-input');
if (searchInput) {
    console.log(searchInput);
    searchInput.addEventListener('input', () => {
        fetchProducts(searchInput.value);
    });
}