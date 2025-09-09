document.addEventListener('DOMContentLoaded', function () {
    loadPrincipalNote();
    loadArticles();
    loadAnnouncements();
    loadReminders();
});

// Utility: format date as DD/MM/YYYY only
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-GB');
}

// Load Principal Note
function loadPrincipalNote() {
    fetch('/api/principal-note')
        .then(response => response.json())
        .then(principalNote => {
            const container = document.getElementById('principal-note');
            if (principalNote) {
                const content = principalNote.content.length > 100
                    ? principalNote.content.substring(0, 100) + "..."
                    : principalNote.content;

                container.innerHTML = `
                    <h6 class="card-title">${principalNote.title}</h6>
                    <p class="card-text">${content}</p>
                    <small class="text-muted">Posted on ${formatDate(principalNote.created_at)}</small>
                `;
            } else {
                container.innerHTML = '<p>No principal note available.</p>';
            }
        })
        .catch(error => console.error("Error loading principal note:", error));
}

// Load Articles
function loadArticles() {
    fetch('/api/articles')
        .then(response => response.json())
        .then(articles => {
            const container = document.getElementById('articles-list');
            if (articles.length > 0) {
                container.innerHTML = articles.map(article => `
                    <div class="post-card card mb-3">
                        <div class="card-body">
                            <h5 class="post-title">${article.title}</h5>
                            <div class="post-meta">By ${article.user_name} on ${formatDate(article.created_at)}</div>
                            <p class="post-content">${article.content}</p>
                        </div>
                    </div>
                `).join('');
            } else {
                container.innerHTML = '<p>No articles available.</p>';
            }
        })
        .catch(error => console.error("Error loading articles:", error));
}

// Load Announcements
function loadAnnouncements() {
    fetch('/api/announcements')
        .then(response => response.json())
        .then(announcements => {
            const container = document.getElementById('announcements-list');
            if (announcements.length > 0) {
                container.innerHTML = announcements.map(announcement => `
                    <div class="alert alert-info fade-in mb-3">
                        <strong>${announcement.title}</strong><br>
                        ${announcement.content}<br>
                        <small class="text-muted">${formatDate(announcement.created_at)}</small>
                    </div>
                `).join('');
            } else {
                container.innerHTML = '<p>No announcements available.</p>';
            }
        })
        .catch(error => console.error("Error loading announcements:", error));
}

// Load Reminders
function loadReminders() {
    fetch('/api/reminders')
        .then(response => response.json())
        .then(reminders => {
            const container = document.getElementById('reminders-list');
            if (reminders.length > 0) {
                container.innerHTML = reminders.map(reminder => `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        ${reminder.content}
                        <span class="badge bg-secondary">${formatDate(reminder.created_at)}</span>
                    </li>
                `).join('');
            } else {
                container.innerHTML = '<p>No reminders available.</p>';
            }
        })
        .catch(error => console.error("Error loading reminders:", error));
}
