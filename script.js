// Extended word lists with more variety
const wordLists = {
    1: ['cat', 'dog', 'run', 'sun', 'hat', 'cup', 'pen', 'box', 'red', 'big', 'top', 'joy', 'sky', 'fly', 'tree', 'bat', 'rat', 'map', 'nap', 'tap', 'cap', 'gap', 'lap', 'sap', 'zap', 'pop', 'mop', 'hop', 'fop', 'wop'],
    2: ['book', 'tree', 'blue', 'star', 'fish', 'bird', 'lamp', 'door', 'rain', 'snow', 'moon', 'love', 'hope', 'dream', 'play', 'game', 'home', 'time', 'hand', 'head', 'heart', 'world', 'water', 'night', 'light', 'music', 'dance', 'happy', 'smile', 'friend'],
    3: ['apple', 'happy', 'water', 'house', 'green', 'music', 'dance', 'smile', 'friend', 'school', 'summer', 'winter', 'spring', 'autumn', 'family', 'people', 'place', 'thing', 'number', 'letter', 'animal', 'plant', 'nature', 'city', 'country', 'planet', 'system', 'center', 'answer', 'member'],
    4: ['computer', 'keyboard', 'software', 'hardware', 'internet', 'program', 'database', 'network', 'website', 'application', 'developer', 'technology', 'information', 'communication', 'education', 'document', 'interface', 'function', 'parameter', 'algorithm', 'structure', 'processor', 'memory', 'storage', 'security', 'password', 'username', 'download', 'upload', 'browser'],
    5: ['javascript', 'algorithm', 'interface', 'application', 'development', 'programming', 'documentation', 'environment', 'configuration', 'compression', 'depression', 'impression', 'expression', 'permission', 'transmission', 'observation', 'construction', 'destruction', 'instruction', 'introduction', 'investigation', 'consideration', 'administration', 'implementation', 'communication', 'organization', 'responsibility', 'accommodation', 'appreciation', 'communication'],
    6: ['programming', 'development', 'technology', 'information', 'mathematics', 'engineering', 'statistics', 'philosophy', 'literature', 'geography', 'chemistry', 'physics', 'biology', 'history', 'economics', 'psychology', 'sociology', 'anthropology', 'architecture', 'medicine', 'agriculture', 'astronomy', 'linguistics', 'navigation', 'temperature', 'atmosphere', 'environment', 'population', 'government', 'investment'],
    7: ['microscopic', 'electromagnetic', 'thermodynamics', 'photosynthesis', 'communication', 'configuration', 'consideration', 'determination', 'implementation', 'authentication', 'authorization', 'administration', 'communication', 'investigation', 'organization', 'representation', 'transportation', 'classification', 'identification', 'accommodation', 'administration', 'communication', 'investigation', 'organization', 'responsibility', 'characteristic', 'acquisition', 'rehabilitation', 'reconfiguration', 'miscommunication'],
    8: ['cryptocurrency', 'hyperparameters', 'electromagnetic', 'photosynthesis', 'organizational', 'mathematical', 'technological', 'philosophical', 'psychological', 'archaeological', 'anthropological', 'astronomical', 'biochemical', 'biotechnological', 'electromechanical', 'microelectronic', 'neurobiological', 'physiological', 'psychochemical', 'sociocultural', 'telecommunication', 'thermochemical', 'electrophotography', 'electrochemistry', 'electromagnetism', 'photoelectric', 'photochemical', 'bioelectrical', 'biochemical', 'biomechanical'],
    9: ['electrocatalysis', 'electrophotography', 'electrooculography', 'electroretinography', 'electromyography', 'electroencephalography', 'electrochemistry', 'electromechanics', 'electroacoustics', 'electrotherapy', 'electrochemistry', 'electrophoresis', 'electrophotography', 'electroosmosis', 'electrowetting', 'electroforming', 'electropolishing', 'electroplating', 'electrotyping', 'electroanalysis', 'electroantennography', 'electrobronchography', 'electrocardiology', 'electrocystography', 'electrodermatography', 'electroendoscopy', 'electrofluorescence', 'electrogastrography', 'electrogynecology', 'electrohemodynamics'],
    10: ['sesquipedalian', 'hippopotomonstrosesquipedaliophobia', 'floccinaucinihilipilification', 'pneumonoultramicroscopicsilicovolcanoconiosis', 'supercalifragilisticexpialidocious', 'pseudopseudohypoparathyroidism', 'thyroparathyroidectomy', 'cryptographically', 'electrospinning', 'counterproductive', 'thermodynamically', 'electrochemistry', 'immunohistochemistry', 'pharmaceutical', 'photoautotrophic', 'psychophysiology', 'sociolinguistic', 'technologically', 'anthropologically', 'archaeologically', 'paleontological', 'microelectronics', 'supramolecular', 'transgenerational', 'electrochemical', 'photoelectrochemical', 'electroanalytical', 'electrophysiological', 'neuropsychological', 'paleoclimatological']
};

// Additional word categories for variety
const wordCategories = {
    tech: ['algorithm', 'database', 'encryption', 'firewall', 'bandwidth', 'middleware', 'endpoint', 'framework', 'repository', 'deployment', 'integration', 'optimization', 'scalability', 'redundancy', 'virtualization'],
    nature: ['mountain', 'river', 'forest', 'desert', 'ocean', 'volcano', 'glacier', 'waterfall', 'canyon', 'valley', 'island', 'peninsula', 'continent', 'ecosystem', 'habitat'],
    food: ['pizza', 'hamburger', 'sushi', 'tacos', 'pasta', 'salad', 'sandwich', 'breakfast', 'dessert', 'appetizer', 'beverage', 'vegetable', 'restaurant', 'ingredient', 'recipe'],
    sports: ['football', 'basketball', 'baseball', 'soccer', 'tennis', 'golf', 'swimming', 'running', 'cycling', 'wrestling', 'gymnastics', 'volleyball', 'hockey', 'cricket', 'rugby'],
    science: ['molecule', 'atom', 'particle', 'gravity', 'magnetism', 'radiation', 'velocity', 'acceleration', 'temperature', 'pressure', 'solution', 'reaction', 'equilibrium', 'catalyst', 'isotope']
};

// Mix words from different categories for more variety
function getRandomWordsFromAllCategories(level, count = 50) {
    const allWords = [];
    
    // Add level-specific words
    if (wordLists[level]) {
        allWords.push(...wordLists[level]);
    }
    
    // Add words from other levels for variety
    for (let l = Math.max(1, level - 1); l <= Math.min(10, level + 1); l++) {
        if (l !== level && wordLists[l]) {
            allWords.push(...wordLists[l]);
        }
    }
    
    // Add category words based on level difficulty
    const categoriesToAdd = level <= 3 ? ['food', 'sports'] : 
                          level <= 6 ? ['nature', 'science'] : 
                          ['tech', 'science'];
    
    categoriesToAdd.forEach(cat => {
        if (wordCategories[cat]) {
            allWords.push(...wordCategories[cat]);
        }
    });
    
    return [...new Set(allWords)]; // Remove duplicates
}

// Game state variables
let currentUser = null;
let currentWord = '';
let score = 0;
let wordsCompleted = 0;
let correctWords = 0;
let totalAttempts = 0;
let timer = 60;
let timerInterval = null;
let gameActive = false;
let currentLevel = 1;
let wordsTyped = [];
let usedWords = [];
let animationTimeouts = [];

// DOM Elements
const authSection = document.getElementById('authSection');
const homeSection = document.getElementById('homeSection');
const gameSection = document.getElementById('gameSection');
const leaderboardSection = document.getElementById('leaderboardSection');
const profileSection = document.getElementById('profileSection');
const mainNav = document.getElementById('mainNav');

// Initialize the game
function init() {
    checkLoggedInUser();
    setupEventListeners();
    createConfettiContainer();
}

// Check if user is already logged in
function checkLoggedInUser() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showSection('home');
        updateNav();
    } else {
        showSection('auth');
        updateNav();
    }
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('wordInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkWord();
        }
    });

    // Real-time word checking
    document.getElementById('wordInput').addEventListener('input', function(e) {
        if (gameActive) {
            const typed = e.target.value.trim().toLowerCase();
            if (typed === currentWord.toLowerCase()) {
                e.target.classList.add('correct');
                e.target.classList.remove('incorrect');
            } else if (currentWord.toLowerCase().startsWith(typed)) {
                e.target.classList.remove('correct', 'incorrect');
            } else {
                e.target.classList.add('incorrect');
                e.target.classList.remove('correct');
            }
        }
    });
}

// Update navigation based on login status
function updateNav() {
    if (currentUser) {
        mainNav.style.display = 'flex';
    } else {
        mainNav.style.display = 'none';
    }
}

// Show specific section
function showSection(section) {
    // Clear any pending animations
    animationTimeouts.forEach(timeout => clearTimeout(timeout));
    animationTimeouts = [];

    // Hide all sections
    authSection.style.display = 'none';
    homeSection.style.display = 'none';
    gameSection.style.display = 'none';
    leaderboardSection.style.display = 'none';
    profileSection.style.display = 'none';

    // Show requested section
    switch(section) {
        case 'auth':
            authSection.style.display = 'block';
            break;
        case 'home':
            if (currentUser) homeSection.style.display = 'block';
            else authSection.style.display = 'block';
            break;
        case 'game':
            if (currentUser) {
                gameSection.style.display = 'block';
                resetGame();
            } else {
                authSection.style.display = 'block';
            }
            break;
        case 'leaderboard':
            if (currentUser) {
                leaderboardSection.style.display = 'block';
                loadLeaderboard();
            } else {
                authSection.style.display = 'block';
            }
            break;
        case 'profile':
            if (currentUser) {
                profileSection.style.display = 'block';
                loadProfile();
            } else {
                authSection.style.display = 'block';
            }
            break;
    }
}

// Toggle between login and signup
function toggleAuth() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    }
}

// Signup functionality
function signup() {
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;

    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }

    // Get existing users
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('Email already registered');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        joinedDate: new Date().toISOString(),
        games: [],
        stats: {
            totalGames: 0,
            totalScore: 0,
            avgAccuracy: 0,
            maxWpm: 0,
            highestLevel: 1,
            avgPerformance: 0,
            performanceByLevel: Array(10).fill(0)
        }
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please login.');
    toggleAuth();
}

// Login functionality
function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showSection('home');
        updateNav();
        clearLoginFields();
    } else {
        alert('Invalid email or password');
    }
}

// Logout functionality
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showSection('auth');
    updateNav();
}

// Clear login fields
function clearLoginFields() {
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

// Start the game
function startGame() {
    if (!currentUser) {
        showSection('auth');
        return;
    }

    gameActive = true;
    score = 0;
    wordsCompleted = 0;
    correctWords = 0;
    totalAttempts = 0;
    wordsTyped = [];
    usedWords = [];
    timer = 60;

    currentLevel = parseInt(document.getElementById('difficultySelect').value);

    document.getElementById('startGameBtn').style.display = 'none';
    document.getElementById('pauseGameBtn').style.display = 'inline-block';
    document.getElementById('resultsPanel').style.display = 'none';
    document.getElementById('wordInput').disabled = false;
    document.getElementById('wordInput').focus();
    document.getElementById('wordInput').classList.remove('correct', 'incorrect');

    updateDisplay();
    generateNewWord();
    startTimer();
}

// Start timer
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timer > 0 && gameActive) {
            timer--;
            document.getElementById('timer').textContent = timer;
            
            // Warning animation for low time
            if (timer <= 10) {
                document.getElementById('timer').parentElement.classList.add('animate-pulse');
            }
        } else if (timer <= 0) {
            endGame();
        }
    }, 1000);
}

// Pause game
function pauseGame() {
    if (gameActive) {
        gameActive = false;
        clearInterval(timerInterval);
        document.getElementById('pauseGameBtn').textContent = '▶️ Resume';
        document.getElementById('wordInput').disabled = true;
    } else {
        gameActive = true;
        document.getElementById('pauseGameBtn').textContent = '⏸️ Pause';
        document.getElementById('wordInput').disabled = false;
        document.getElementById('wordInput').focus();
        startTimer();
    }
}

// Reset game
function resetGame() {
    clearInterval(timerInterval);
    gameActive = false;
    score = 0;
    wordsCompleted = 0;
    correctWords = 0;
    totalAttempts = 0;
    wordsTyped = [];
    usedWords = [];
    timer = 60;

    // Remove animations
    document.getElementById('timer').parentElement.classList.remove('animate-pulse');

    document.getElementById('startGameBtn').style.display = 'inline-block';
    document.getElementById('pauseGameBtn').style.display = 'none';
    document.getElementById('pauseGameBtn').textContent = '⏸️ Pause';
    document.getElementById('resultsPanel').style.display = 'none';
    document.getElementById('wordInput').value = '';
    document.getElementById('wordInput').disabled = true;
    document.getElementById('wordInput').classList.remove('correct', 'incorrect');
    document.getElementById('currentWord').textContent = 'Click Start Game to Begin!';
    document.getElementById('currentWord').classList.remove('animate-wordAppear');

    updateDisplay();
}

// Generate new word
function generateNewWord() {
    // Get random words from all available sources
    const availableWords = getRandomWordsFromAllCategories(currentLevel);
    
    // Filter out used words
    const unusedWords = availableWords.filter(w => !usedWords.includes(w));
    
    // If all words used, reset used words
    if (unusedWords.length === 0) {
        usedWords = [];
    }
    
    // Select random word
    currentWord = unusedWords[Math.floor(Math.random() * unusedWords.length)];
    usedWords.push(currentWord);
    
    // Display word with animation
    const wordElement = document.getElementById('currentWord');
    wordElement.textContent = currentWord;
    wordElement.classList.remove('animate-wordAppear');
    
    // Trigger reflow
    void wordElement.offsetWidth;
    
    // Add animation
    wordElement.classList.add('animate-wordAppear');
    
    document.getElementById('wordInput').value = '';
    document.getElementById('wordInput').classList.remove('correct', 'incorrect');
}

// Check typed word
function checkWord() {
    if (!gameActive) return;

    const typed = document.getElementById('wordInput').value.trim().toLowerCase();
    totalAttempts++;

    if (typed === currentWord.toLowerCase()) {
        // Correct word
        correctWords++;
        wordsCompleted++;
        const wordScore = calculateWordScore();
        score += wordScore;
        wordsTyped.push({ word: currentWord, correct: true });
        
        // Visual feedback
        document.getElementById('wordInput').classList.add('correct');
        
        // Show score popup
        showScorePopup(wordScore);
        
        // Create confetti for correct answers
        createConfetti();
        
        // Generate new word after short delay
        animationTimeouts.push(setTimeout(() => {
            generateNewWord();
        }, 200));
    } else {
        // Incorrect word
        score = Math.max(0, score - 5);
        wordsTyped.push({ word: currentWord, correct: false });
        document.getElementById('wordInput').classList.add('incorrect');
        
        // Shake animation
        const inputElement = document.getElementById('wordInput');
        inputElement.classList.add('animate-incorrectShake');
        
        animationTimeouts.push(setTimeout(() => {
            inputElement.classList.remove('animate-incorrectShake');
        }, 500));
    }

    updateDisplay();
}

// Calculate word score based on level and time
function calculateWordScore() {
    const baseScore = currentLevel * 10;
    // Bonus for longer words
    const lengthBonus = Math.floor(currentWord.length / 3) * 5;
    return baseScore + lengthBonus;
}

// Update display
function updateDisplay() {
    document.getElementById('score').textContent = score;
    document.getElementById('wordsCompleted').textContent = `Words: ${wordsCompleted}`;
    
    const accuracy = totalAttempts > 0 ? Math.round((correctWords / totalAttempts) * 100) : 100;
    document.getElementById('accuracy').textContent = `${accuracy}%`;

    const progress = (wordsCompleted / 20) * 100;
    document.getElementById('progressFill').style.width = `${Math.min(progress, 100)}%`;
    document.getElementById('timer').textContent = timer;
}

// Show score popup animation
function showScorePopup(points) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = `+${points}`;
    popup.style.color = getScoreColor(points);
    document.body.appendChild(popup);

    animationTimeouts.push(setTimeout(() => {
        popup.remove();
    }, 800));
}

// Get color based on score
function getScoreColor(points) {
    if (points >= 50) return '#28a745';
    if (points >= 30) return '#ffc107';
    return '#4a90d9';
}

// Create confetti container
function createConfettiContainer() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    container.id = 'confettiContainer';
    document.body.appendChild(container);
}

// Create confetti particles
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    const colors = ['#667eea', '#764ba2', '#4a90d9', '#28a745', '#ffc107', '#ff6b6b'];
    
    for (let i = 0; i < 10; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        container.appendChild(confetti);

        animationTimeouts.push(setTimeout(() => {
            confetti.remove();
        }, 3000));
    }
}

// End game
function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    document.getElementById('wordInput').disabled = true;
    document.getElementById('pauseGameBtn').style.display = 'none';
    document.getElementById('timer').parentElement.classList.remove('animate-pulse');

    const accuracy = totalAttempts > 0 ? Math.round((correctWords / totalAttempts) * 100) : 0;
    const wpm = Math.round(wordsCompleted); // Words per minute
    const performance = calculatePerformance(score, accuracy, wpm, currentLevel);

    // Show results with celebration
    if (performance >= 8) {
        createConfetti();
    }

    document.getElementById('finalScore').textContent = score;
    document.getElementById('wordsCompletedResult').textContent = wordsCompleted;
    document.getElementById('accuracyResult').textContent = `${accuracy}%`;
    document.getElementById('wpmResult').textContent = wpm;
    document.getElementById('levelCompleted').textContent = currentLevel;
    document.getElementById('performanceResult').textContent = performance;

    document.getElementById('resultsPanel').style.display = 'block';

    // Update user's stats
    updateUserStats(score, accuracy, wpm, currentLevel, performance);
}

// Calculate performance score (1-10 scale)
function calculatePerformance(score, accuracy, wpm, level) {
    // Normalize score based on level
    const normalizedScore = score / (level * 10);
    const normalizedWpm = wpm / (level * 3);
    const normalizedAccuracy = accuracy / 100;

    // Calculate weighted average
    const performance = Math.round((normalizedScore * 0.4 + normalizedWpm * 0.4 + normalizedAccuracy * 0.2) * 10);
    return Math.min(10, Math.max(1, performance));
}

// Update user statistics
function updateUserStats(score, accuracy, wpm, level, performance) {
    if (!currentUser) return;

    const games = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = games.findIndex(u => u.id === currentUser.id);

    if (userIndex !== -1) {
        const user = games[userIndex];
        
        // Add game result
        const gameResult = {
            date: new Date().toISOString(),
            level: level,
            score: score,
            accuracy: accuracy,
            wpm: wpm,
            performance: performance,
            wordsCompleted: wordsCompleted
        };
        
        user.games.push(gameResult);
        user.stats.totalGames++;
        user.stats.totalScore += score;
        user.stats.avgAccuracy = Math.round((user.stats.avgAccuracy * (user.stats.totalGames - 1) + accuracy) / user.stats.totalGames);
        user.stats.maxWpm = Math.max(user.stats.maxWpm, wpm);
        user.stats.highestLevel = Math.max(user.stats.highestLevel, level);
        
        // Update performance by level
        if (performance > user.stats.performanceByLevel[level - 1]) {
            user.stats.performanceByLevel[level - 1] = performance;
        }
        
        user.stats.avgPerformance = Math.round(user.stats.performanceByLevel.reduce((a, b) => a + b, 0) / 10);

        // Save updated user
        games[userIndex] = user;
        currentUser = user;
        localStorage.setItem('users', JSON.stringify(games));
        localStorage.setItem('currentUser', JSON.stringify(user));

        // Add to leaderboard
        addToLeaderboard(gameResult);
    }
}

// Add result to leaderboard
function addToLeaderboard(gameResult) {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    
    leaderboard.push({
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        ...gameResult
    });

    // Sort by score and keep top 100
    leaderboard.sort((a, b) => b.score - a.score);
    const top100 = leaderboard.slice(0, 100);
    
    localStorage.setItem('leaderboard', JSON.stringify(top100));
}

// Save result (called from results panel)
function saveResult() {
    alert('Result saved successfully!');
}

// Play again
function playAgain() {
    document.getElementById('resultsPanel').style.display = 'none';
    startGame();
}

// Change difficulty
function changeDifficulty() {
    if (!gameActive) {
        currentLevel = parseInt(document.getElementById('difficultySelect').value);
        usedWords = [];
    }
}

// Load leaderboard
function loadLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    const filter = document.getElementById('leaderboardFilter').value;
    
    let filteredLeaderboard = leaderboard;
    if (filter !== 'all') {
        filteredLeaderboard = leaderboard.filter(entry => entry.level === parseInt(filter));
    }

    const tbody = document.getElementById('leaderboardBody');
    tbody.innerHTML = '';

    if (filteredLeaderboard.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No records found</td></tr>';
        return;
    }

    filteredLeaderboard.forEach((entry, index) => {
        const tr = document.createElement('tr');
        tr.className = `rank-${index + 1 <= 3 ? index + 1 : ''}`;
        tr.style.animationDelay = `${index * 0.05}s`;
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${entry.userName}</td>
            <td>Level ${entry.level}</td>
            <td>${entry.score}</td>
            <td>${entry.accuracy}%</td>
            <td>${entry.wpm}</td>
            <td>${new Date(entry.date).toLocaleDateString()}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Filter leaderboard
function filterLeaderboard() {
    loadLeaderboard();
}

// Load profile
function loadProfile() {
    if (!currentUser) return;

    // Profile header
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileInitial').textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('profileJoined').textContent = `Joined: ${new Date(currentUser.joinedDate).toLocaleDateString()}`;

    // Stats
    document.getElementById('totalGames').textContent = currentUser.stats.totalGames;
    document.getElementById('totalScore').textContent = currentUser.stats.totalScore;
    document.getElementById('avgAccuracy').textContent = `${currentUser.stats.avgAccuracy}%`;
    document.getElementById('maxWpm').textContent = currentUser.stats.maxWpm;
    document.getElementById('highestLevel').textContent = currentUser.stats.highestLevel;
    document.getElementById('avgPerformance').textContent = currentUser.stats.avgPerformance;

    // Performance by level
    const performanceBars = document.getElementById('performanceBars');
    performanceBars.innerHTML = '';

    currentUser.stats.performanceByLevel.forEach((perf, index) => {
        const div = document.createElement('div');
        div.className = 'performance-item';
        div.style.animationDelay = `${index * 0.1}s`;
        div.innerHTML = `
            <span class="performance-label">Level ${index + 1}</span>
            <div class="performance-bar-container">
                <div class="performance-bar-fill" style="width: ${perf * 10}%; background: ${getPerformanceColor(perf)}"></div>
            </div>
            <span class="performance-value">${perf}</span>
        `;
        performanceBars.appendChild(div);
    });

    // Recent games
    const recentGames = currentUser.games.slice(-10).reverse();
    const recentGamesBody = document.getElementById('recentGamesBody');
    recentGamesBody.innerHTML = '';

    if (recentGames.length === 0) {
        recentGamesBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No games played yet</td></tr>';
        return;
    }

    recentGames.forEach((game, index) => {
        const tr = document.createElement('tr');
        tr.style.animationDelay = `${index * 0.05}s`;
        tr.innerHTML = `
            <td>${new Date(game.date).toLocaleDateString()}</td>
            <td>Level ${game.level}</td>
            <td>${game.score}</td>
            <td>${game.accuracy}%</td>
            <td>${game.wpm}</td>
            <td>${game.performance}</td>
        `;
        recentGamesBody.appendChild(tr);
    });
}

// Get performance color
function getPerformanceColor(performance) {
    if (performance >= 8) return 'linear-gradient(90deg, #28a745, #20c997)';
    if (performance >= 6) return 'linear-gradient(90deg, #ffc107, #fd7e14)';
    if (performance >= 4) return 'linear-gradient(90deg, #fd7e14, #dc3545)';
    return 'linear-gradient(90deg, #dc3545, #6c757d)';
}

// Clear profile data
function clearProfileData() {
    if (confirm('Are you sure you want to clear all your game data? This cannot be undone.')) {
        if (!currentUser) return;

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);

        if (userIndex !== -1) {
            users[userIndex].games = [];
            users[userIndex].stats = {
                totalGames: 0,
                totalScore: 0,
                avgAccuracy: 0,
                maxWpm: 0,
                highestLevel: 1,
                avgPerformance: 0,
                performanceByLevel: Array(10).fill(0)
            };

            localStorage.setItem('users', JSON.stringify(users));
            currentUser = users[userIndex];
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            // Clear from leaderboard
            const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
            const newLeaderboard = leaderboard.filter(entry => entry.userId !== currentUser.id);
            localStorage.setItem('leaderboard', JSON.stringify(newLeaderboard));

            loadProfile();
            alert('Data cleared successfully!');
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
