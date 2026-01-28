let fav = [];
try
{
    const saved = localStorage.getItem('fav');
    fav = saved ? JSON.parse(saved) : [];
}
catch (e)
{
    fav = [];
}

function saveFavorites()
{
    localStorage.setItem('fav', JSON.stringify(fav));
}

function toggleFavorite(eventId)
    {
        const index = fav.indexOf(eventId);
    
        if (index === -1)
        {
            fav.push(eventId);
        }
        else
        {
            fav.splice(index, 1);
        }
        
        updateButton(eventId);
        saveFavorites();
    }

function updateButton(eventId)
{
    const btn = document.getElementById(`event-${eventId}`);
    if (!btn) return;

    btn.textContent = fav.includes(eventId)
        ? 'Не цікаво'
        : 'Цікаво';
}

document.getElementById('event-1')
    .addEventListener('click', () => toggleFavorite(1));

document.getElementById('event-2')
    .addEventListener('click', () => toggleFavorite(2));

document.getElementById('event-3')
    .addEventListener('click', () => toggleFavorite(3));

updateButton(1);
updateButton(2);
updateButton(3);