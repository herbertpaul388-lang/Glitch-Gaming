document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.game-card');
    const popup = document.getElementById('gamePopup');
    const gameFrame = document.getElementById('gameFrame');
    const gameTitle = document.getElementById('gameTitle');
    const closeGameButton = document.getElementById('closeGameButton');
    
    // Store last game in localStorage for persistence
    let lastGameId = localStorage.getItem('lastGameId');
    
    // Add click event to open games in fullscreen popup
    cards.forEach((card) => {
        const playButton = card.querySelector('.play-button');
        
        const openGame = () => {
            const gameId = card.getAttribute('data-game-id');
            const gameUrl = card.getAttribute('data-game-url');
            const title = card.getAttribute('data-game-title');
            
            // Store last played game in localStorage
            localStorage.setItem('lastGameId', gameId);
            
            // Remove highlight from all cards
            cards.forEach(c => c.classList.remove('highlight'));
            // Add highlight to current card
            card.classList.add('highlight');
            
            // Open popup
            gameTitle.textContent = title;
            gameFrame.src = gameUrl;
            popup.style.display = 'flex';
            
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
            
            // Handle iframe load errors
            gameFrame.onerror = () => {
                alert('Failed to load the game. Please try another game or check your connection.');
                closeGame();
            };
        };
        
        // Add click events to both card and play button
        card.addEventListener('click', openGame);
        playButton.addEventListener('click', (e) => {
            e.stopPropagation();
            openGame();
        });
    });

    // Load and highlight last played game
    if (lastGameId !== null) {
        const lastCard = document.querySelector(`[data-game-id="${lastGameId}"]`);
        if (lastCard) {
            lastCard.classList.add('highlight');
            setTimeout(() => {
                lastCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }

    // Close popup
    const closeGame = () => {
        popup.style.display = 'none';
        gameFrame.src = '';
        document.body.style.overflow = 'auto';
    };

    closeGameButton.addEventListener('click', closeGame);

    // Close popup when clicking outside
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            closeGame();
        }
    });

    // Escape key to close popup
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popup.style.display === 'flex') {
            closeGame();
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add smooth hover effects to cards
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('highlight')) {
                card.style.transform = '';
            }
        });
    });
});