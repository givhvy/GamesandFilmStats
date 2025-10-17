// Data storage
let movies = [];
let games = [];

// Check if Firebase is loaded
if (typeof firebase === 'undefined') {
    console.error('Firebase is not loaded!');
    alert('Firebase connection error. Please check console.');
}

// Firebase database references
const moviesRef = database.ref('movies');
const gamesRef = database.ref('games');

// Load data from Firebase
moviesRef.on('value', (snapshot) => {
    const data = snapshot.val();
    movies = data ? Object.values(data) : [];
    displayMovies();
    console.log('Movies loaded:', movies.length);
}, (error) => {
    console.error('Error loading movies:', error);
    alert('Error loading movies: ' + error.message);
});

gamesRef.on('value', (snapshot) => {
    const data = snapshot.val();
    games = data ? Object.values(data) : [];
    displayGames();
    console.log('Games loaded:', games.length);
}, (error) => {
    console.error('Error loading games:', error);
    alert('Error loading games: ' + error.message);
});

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');

        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    });
});

// Movie form submission
document.getElementById('movie-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const movie = {
        id: Date.now(),
        title: document.getElementById('movie-title').value,
        date: new Date().toISOString().split('T')[0],
        status: document.querySelector('input[name="movie-status"]:checked').value,
        rating: document.querySelector('input[name="movie-rating"]:checked').value
    };

    console.log('Adding movie:', movie);

    // Save to Firebase
    moviesRef.child(movie.id).set(movie)
        .then(() => {
            console.log('Movie added successfully!');
            e.target.reset();
        })
        .catch((error) => {
            console.error('Error adding movie:', error);
            alert('Error adding movie: ' + error.message);
        });
});

// Game form submission
document.getElementById('game-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const game = {
        id: Date.now(),
        title: document.getElementById('game-title').value,
        date: new Date().toISOString().split('T')[0],
        status: document.querySelector('input[name="game-status"]:checked').value,
        rating: document.querySelector('input[name="game-rating"]:checked').value
    };

    console.log('Adding game:', game);

    // Save to Firebase
    gamesRef.child(game.id).set(game)
        .then(() => {
            console.log('Game added successfully!');
            e.target.reset();
        })
        .catch((error) => {
            console.error('Error adding game:', error);
            alert('Error adding game: ' + error.message);
        });
});

// Display movies
function displayMovies() {
    const movieList = document.getElementById('movie-list');

    if (movies.length === 0) {
        movieList.innerHTML = '<div class="empty-message">No movies added yet. Add your first movie above!</div>';
        return;
    }

    // Sort by date (newest first)
    const sortedMovies = [...movies].sort((a, b) => new Date(b.date) - new Date(a.date));

    movieList.innerHTML = sortedMovies.map(movie => `
        <div class="item-card">
            <div class="item-header">
                <div class="item-title">${movie.title}</div>
                <div class="item-rating">${getRatingIcon(movie.rating)}</div>
            </div>
            <div class="item-info">
                <div class="item-date">
                    📅 ${formatDate(movie.date)}
                </div>
                <div class="item-status status-${movie.status}">
                    ${getStatusText(movie.status)}
                </div>
            </div>
            <button class="delete-btn" onclick="deleteMovie(${movie.id})">Delete</button>
        </div>
    `).join('');
}

// Display games
function displayGames() {
    const gameList = document.getElementById('game-list');

    if (games.length === 0) {
        gameList.innerHTML = '<div class="empty-message">No games added yet. Add your first game above!</div>';
        return;
    }

    // Sort by date (newest first)
    const sortedGames = [...games].sort((a, b) => new Date(b.date) - new Date(a.date));

    gameList.innerHTML = sortedGames.map(game => `
        <div class="item-card">
            <div class="item-header">
                <div class="item-title">${game.title}</div>
                <div class="item-rating">${getRatingIcon(game.rating)}</div>
            </div>
            <div class="item-info">
                <div class="item-date">
                    📅 ${formatDate(game.date)}
                </div>
                <div class="item-status status-${game.status}">
                    ${getStatusText(game.status)}
                </div>
            </div>
            <button class="delete-btn" onclick="deleteGame(${game.id})">Delete</button>
        </div>
    `).join('');
}

// Delete movie
function deleteMovie(id) {
    if (confirm('Are you sure you want to delete this movie?')) {
        moviesRef.child(id).remove();
    }
}

// Delete game
function deleteGame(id) {
    if (confirm('Are you sure you want to delete this game?')) {
        gamesRef.child(id).remove();
    }
}

// Helper functions
function getRatingIcon(rating) {
    return rating === 'good' ? '👍 Good' : '👎 Bad';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getStatusText(status) {
    const statusMap = {
        'complete': 'Complete',
        'doing': 'Doing'
    };
    return statusMap[status] || status;
}
