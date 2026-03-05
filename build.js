const fs = require('fs');
const path = require('path');

const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
    fs.mkdirSync(distPath);
}

const htmlPath = path.join(__dirname, 'public', 'index.html');
const cssPath = path.join(__dirname, 'public', 'style.css');
const dataPath = path.join(__dirname, 'public', 'talks.json');
const scriptPath = path.join(__dirname, 'public', 'script.js');

let htmlContent = fs.readFileSync(htmlPath, 'utf8');
const cssContent = fs.readFileSync(cssPath, 'utf8');
const dataContent = fs.readFileSync(dataPath, 'utf8');
const scriptContent = fs.readFileSync(scriptPath, 'utf8');

// Embed CSS
htmlContent = htmlContent.replace('<link rel="stylesheet" href="style.css">', `<style>${cssContent}</style>`);

// Embed Data and Script
const scriptBlock = `
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const scheduleContainer = document.getElementById('schedule');
        const searchInput = document.getElementById('searchInput');
        const allTalks = ${dataContent};

        renderSchedule(allTalks);

        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase();
            const filteredTalks = allTalks.filter(item => {
                if (item.type === 'break') {
                    // Always show breaks, or hide them during search? Let's show them.
                    // return true; 
                    
                    // Let's hide breaks on search to make it cleaner
                    return false;
                }
                return item.categories.some(category => category.toLowerCase().includes(searchTerm));
            });

            if(searchInput.value.length > 0) {
                renderSchedule(filteredTalks);
            } else {
                renderSchedule(allTalks);
            }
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
</script>
`;

htmlContent = htmlContent.replace('<script src="talks.json"></script>', '');
htmlContent = htmlContent.replace('<script src="script.js"></script>', scriptBlock);


const finalHtmlPath = path.join(distPath, 'index.html');
fs.writeFileSync(finalHtmlPath, htmlContent);

console.log('Build successful! Serverless file created at dist/index.html');
