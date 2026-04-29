document.addEventListener('DOMContentLoaded', () => {
    highlightUpcomingMatch();
    setupPlayerToggle();
    setupVideoAlerts();
    startGallerySlider();
    setupNavigationHighlight();
});

function highlightUpcomingMatch() {
    const now = new Date();
    const hour = now.getHours();

    document.querySelectorAll('.match-schedule-row').forEach(row => {
        const timeText = row.querySelector('.match-time')?.textContent || "";
        const matchTime = parseInt(timeText.match(/\d+/));
        if (matchTime === hour) {
            row.style.backgroundColor = "#006400";
        }
    });
}

function setupPlayerToggle() {
    const rows = document.querySelectorAll('.player-status-row');
    rows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            const details = row.querySelector('p');
            if (details) {
                details.style.display = details.style.display === 'none' ? 'block' : 'none';
            }
        });
    });
}

function setupVideoAlerts() {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('play', () => {
            alert('Enjoy the highlights!');
        }, { once: true });
    });
}

function startGallerySlider() {
    const slider = document.querySelector('.gallery-slider');
    if (!slider) return;

    let scrollAmount = 0;
    setInterval(() => {
        scrollAmount += 310;
        if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
            scrollAmount = 0;
        }
        slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    }, 3000);
}

function setupNavigationHighlight() {
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            link.style.backgroundColor = 'orange';
        });
    });
}
