// Dynamic Navigation Logic
function nextPage(pageNumber) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Reset the "No" button position if they loop back or leave the page
    if (pageNumber !== 4) {
        const noBtn = document.getElementById('no-btn');
        if (noBtn) {
            noBtn.style.position = 'absolute';
            noBtn.style.left = '';
            noBtn.style.top = '';
        }
        const statusEmoji = document.getElementById('status-emoji');
        if (statusEmoji) statusEmoji.innerText = "🌹";
    }
}

function resetPages() {
    nextPage(1);
}

// Interaction Event Listeners for Page 4
document.addEventListener("DOMContentLoaded", () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const statusEmoji = document.getElementById('status-emoji');

    if (noBtn && yesBtn && statusEmoji) {
        // Teleport the "No" button on mouseover (Desktop) or touchstart (Mobile)
        const moveButton = () => {
            statusEmoji.innerText = "😭"; // Switch to crying face
            
            const padding = 120;
            const randomX = Math.random() * (window.innerWidth - noBtn.offsetWidth - padding) + padding / 2;
            const randomY = Math.random() * (window.innerHeight - noBtn.offsetHeight - padding) + padding / 2;

            noBtn.style.position = 'fixed';
            noBtn.style.left = `${randomX}px`;
            noBtn.style.top = `${randomY}px`;
        };

        noBtn.addEventListener('mouseover', moveButton);
        noBtn.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Prevents clicking on mobile
            moveButton();
        });

        // Switch to a happy face when mouse points back toward the "Yes" button
        yesBtn.addEventListener('mouseover', () => {
            statusEmoji.innerText = "😊";
        });
    }
});