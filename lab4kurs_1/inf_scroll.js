let favoriteEvents = [];
let page = 1;
const limit = 5;
let loading = false;

try {
    const saved = localStorage.getItem('favoriteEvents');
    favoriteEvents = saved ? JSON.parse(saved) : [];
} catch {
    favoriteEvents = [];
}

function saveFavorites() {
    localStorage.setItem('favoriteEvents', JSON.stringify(favoriteEvents));
}

function toggleFavorite(id) {
    const index = favoriteEvents.indexOf(id);
    if (index === -1) {
        favoriteEvents.push(id);
    } else {
        favoriteEvents.splice(index, 1);
    }
    saveFavorites();
    updateFavoritesUI();
}

function isFavorite(id) {
    return favoriteEvents.includes(id);
}

async function fetchEvents(page) {
    const url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP помилка: ${response.status}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Помилка при завантаженні подій:', error.message);
        return [];
    }
}

function renderEvents(events) {
    const container = document.getElementById('events');

    events.forEach(event => {
        const div = document.createElement('div');
        div.className = 'event-card';
        div.dataset.id = event.id;

        div.innerHTML = `
            <h3>${event.title}</h3>
            <p>${event.body}</p>
            <button class="favorite-btn">
                ${isFavorite(event.id) ? '✔ Цікаво' : 'Цікаво'}
            </button>
        `;

        div.querySelector('.favorite-btn').addEventListener('click', () => toggleFavorite(event.id));

        container.appendChild(div);
    });
}

function updateFavoritesUI() {
    const cards = document.querySelectorAll('.event-card');
    cards.forEach(card => {
        const id = parseInt(card.dataset.id, 10);
        const btn = card.querySelector('.favorite-btn');
        if (isFavorite(id)) {
            btn.textContent = '✔ Цікаво';
        } else {
            btn.textContent = 'Цікаво';
        }
    });
}

async function loadNextPage() {
    if (loading) return;
    loading = true;

    const events = await fetchEvents(page);
    if (events.length > 0) {
        renderEvents(events);
        page++;
    }

    loading = false;
}

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const viewportHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    if (scrollTop + viewportHeight >= fullHeight - 10) {
        loadNextPage();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    loadNextPage();
});
