async function fetchEvents(page = 1)
{
    const limit = 5;
    const url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`;

    try
    {
        const response = await fetch(url);

        if (!response.ok)
        {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        return data;

    }
    catch (error)
    {
        console.error('Помилка при завантаженні подій:', error.message);
        return [];
    }

}

let currentPage = 1;

async function loadEvents()
{
    const events = await fetchEvents(currentPage);
    console.log(`Події сторінки ${currentPage}:`, events);

    const container = document.getElementById('events');
    if (container)
    {
        container.innerHTML = events.map(e => `<div>
            <h3>${e.title}</h3>
            <p>${e.body}</p>
        </div>`).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            currentPage++;
            loadEvents();
        });
    }

    loadEvents();
});
