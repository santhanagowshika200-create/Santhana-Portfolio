
const menu = document.querySelector('.menu');
const links = document.querySelector('.navlinks');

if (menu && links) {
    menu.addEventListener('click', () => {
        links.classList.toggle('open');
    });
}

// Fetch projects from MongoDB backend
const projectsContainer = document.getElementById('projects-container');

if (projectsContainer) {
    fetch('http://localhost:5000/api/projects')
        .then(response => {
            if (!response.ok) {
                throw new Error('Unable to fetch projects');
            }
            return response.json();
        })
        .then(projects => {
            if (projects.length === 0) return;

            projectsContainer.innerHTML = '';

            projects.forEach(project => {
                const card = document.createElement(
                    project.link ? 'a' : 'div'
                );

                card.className = 'card';

                if (project.link) {
                    card.href = project.link;
                }

                const tag = document.createElement('span');
                tag.className = 'tag';
                tag.textContent = 'PROJECT';

                const title = document.createElement('h3');
                title.textContent = project.title;

                const description = document.createElement('p');
                description.textContent = project.description;

                const technologies = document.createElement('p');
                technologies.className = 'muted';
                technologies.textContent =
                    (project.technologies || []).join(' · ');

                card.append(tag, title, description, technologies);
                projectsContainer.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Projects loading error:', error);
        });
}
