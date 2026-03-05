document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let allTalks = [];

    fetch('talks.json')
        .then(response => response.json())
        .then(data => {
            allTalks = data;
            renderSchedule(allTalks);
        });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTalks = allTalks.filter(item => {
            if (item.type === 'break') {
                return true;
            }
            return item.categories.some(category => category.toLowerCase().includes(searchTerm));
        });
        renderSchedule(filteredTalks);
    });

    function renderSchedule(talks) {
        scheduleContainer.innerHTML = '';
        talks.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('schedule-item');
            if (item.type === 'break') {
                itemElement.classList.add('break');
                itemElement.innerHTML = `
                    <p class="time">${item.startTime} - ${item.endTime}</p>
                    <h2>${item.title}</h2>
                `;
            } else {
                itemElement.innerHTML = `
                    <p class="time">${item.startTime} - ${item.endTime}</p>
                    <h2>${item.title}</h2>
                    <p class="speakers">By: ${item.speakers.join(', ')}</p>
                    <p>${item.description}</p>
                    <div class="categories">
                        ${item.categories.map(category => `<span class="category">${category}</span>`).join('')}
                    </div>
                `;
            }
            scheduleContainer.appendChild(itemElement);
        });
    }
});
