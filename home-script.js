document.addEventListener('DOMContentLoaded', () => {
    // Button Elements
    const startGameBtn = document.getElementById('startGame');
    const howToPlayBtn = document.getElementById('howToPlay');
    
    // Modal Elements
    const modal = document.getElementById('howToPlayModal');
    const closeButton = document.querySelector('.close-button');

    // Start Game Button
    startGameBtn.addEventListener('click', () => {
        // Add your game start logic here
        console.log('Starting game...');
        // Redirect to game page or start game
        // window.location.href = 'game.html';
        window.location.href = 'game.html';
    });

    // How to Play` Button & Modal
    howToPlayBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    // Close modal when clicking the X button
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Add button hover effects
    const buttons = document.querySelectorAll('.button');
    buttons.forEach(button => {
        button.addEventListener('mouseover', () => {
            button.style.transform = 'translateY(-2px)';
        });

        button.addEventListener('mouseout', () => {
            button.style.transform = 'translateY(0)';
        });
    });
});

function newFunction() {
    window.location.href = 'index.html';
}
