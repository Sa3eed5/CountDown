let targetDate = new Date('2027-05-12T00:00:00');
let countdownInterval;
let completedDays = new Set();

// Save progress to localStorage
function saveProgress() {
    const progressData = {
        targetDate: targetDate.toISOString(),
        completedDays: Array.from(completedDays),
        lastSaved: new Date().toISOString()
    };
    localStorage.setItem('countdownProgress', JSON.stringify(progressData));
}

// Load progress from localStorage
function loadProgress() {
    const savedData = localStorage.getItem('countdownProgress');
    if (savedData) {
        try {
            const progressData = JSON.parse(savedData);
            targetDate = new Date(progressData.targetDate);
            completedDays = new Set(progressData.completedDays || []);
            
            // Update the date input to match loaded target date
            const dateInput = document.getElementById('targetDateInput');
            if (dateInput) {
                dateInput.value = targetDate.toISOString().split('T')[0];
            }
            
            return true;
        } catch (error) {
            console.error('Error loading progress:', error);
            return false;
        }
    }
    return false;
}

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    // Subtract completed days from total days
    const totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));
    const remainingDays = totalDays - completedDays.size;
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl.textContent !== Math.max(0, remainingDays).toString().padStart(2, '0')) {
        daysEl.style.animation = 'numberFlip 0.5s ease-in-out';
        setTimeout(() => daysEl.style.animation = '', 500);
    }
    if (secondsEl.textContent !== seconds.toString().padStart(2, '0')) {
        secondsEl.style.animation = 'numberFlip 0.3s ease-in-out';
        setTimeout(() => secondsEl.style.animation = '', 300);
    }

    daysEl.textContent = Math.max(0, remainingDays).toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');
}

// Responsive adjustments
function adjustForScreenSize() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    
    // Adjust confetti count based on screen size
    let confettiCount = 20;
    if (screenWidth < 480) {
        confettiCount = 12;
    } else if (screenWidth < 768) {
        confettiCount = 16;
    }
    
    return { confettiCount };
}

function createCelebration() {
    const { confettiCount } = adjustForScreenSize();
    
    // Create celebration overlay
    const overlay = document.createElement('div');
    overlay.className = 'celebration-overlay';
    document.body.appendChild(overlay);

    // Create celebration text
    const celebrationText = document.createElement('div');
    celebrationText.className = 'celebration-text';
    celebrationText.textContent = '🎉 Every tick of the clock brings us closer to the big day. 🎉';
    document.body.appendChild(celebrationText);

    // Create confetti with responsive count
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
        overlay.appendChild(confetti);
    }

    // Adjust fireworks count for smaller screens
    const fireworksCount = window.innerWidth < 768 ? 5 : 8;
    for (let i = 0; i < fireworksCount; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 200);
    }

    // Remove celebration elements after animation
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
        if (celebrationText.parentNode) {
            celebrationText.parentNode.removeChild(celebrationText);
        }
    }, 2500);
}

function createFirework() {
    const colors = ['#a8edea', '#fed6e3', '#d299c2', '#ffd89b', '#c2e9fb', '#fcb69f'];
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.6 + window.innerHeight * 0.2;

    for (let i = 0; i < 12; i++) {
        const firework = document.createElement('div');
        firework.className = 'fireworks';
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        firework.style.left = x + 'px';
        firework.style.top = y + 'px';
        
        const angle = (360 / 12) * i;
        const distance = Math.random() * 100 + 50;
        const radians = angle * (Math.PI / 180);
        const deltaX = Math.cos(radians) * distance;
        const deltaY = Math.sin(radians) * distance;
        
        firework.style.setProperty('--deltaX', deltaX + 'px');
        firework.style.setProperty('--deltaY', deltaY + 'px');
        
        firework.style.animation = `fireworksExplode 1.5s ease-out forwards`;
        firework.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        
        document.body.appendChild(firework);
        
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 1500);
    }

    // Add sparkles around firework
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = (x + Math.random() * 40 - 20) + 'px';
        sparkle.style.top = (y + Math.random() * 40 - 20) + 'px';
        sparkle.style.animationDelay = Math.random() * 0.3 + 's';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}

function updateProgressDisplay() {
    const progressInfo = document.getElementById('progressInfo');
    if (progressInfo) {
        const totalDays = Math.ceil((targetDate - new Date()) / (1000 * 60 * 60 * 24));
        const completedCount = completedDays.size;
        const progressPercentage = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;
        
        if (completedCount > 0) {
            progressInfo.innerHTML = `📊 Progress: ${completedCount} days completed (${progressPercentage}%) | Last saved: ${new Date().toLocaleTimeString()}`;
            progressInfo.classList.remove('hidden');
        } else {
            progressInfo.classList.add('hidden');
        }
    }
}

// Reset all progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This action cannot be undone.')) {
        completedDays.clear();
        localStorage.removeItem('countdownProgress');
        generateDaysGrid();
        updateProgressDisplay();
        console.log('Progress reset successfully');
    }
}

// Create click ripple effect
function createClickRipple(element, event) {
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

// Create sparkle effects around click
function createClickSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'click-sparkle';
        
        const angle = (360 / 6) * i;
        const distance = 20 + Math.random() * 15;
        const radians = angle * (Math.PI / 180);
        const x = centerX + Math.cos(radians) * distance;
        const y = centerY + Math.sin(radians) * distance;
        
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.animationDelay = (i * 0.1) + 's';
        
        element.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
}

function generateDaysGrid() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const totalDays = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));
    
    const grid = document.getElementById('daysGrid');
    grid.innerHTML = '';
    
    // Don't clear completed days when regenerating - keep them
    
    // Add info text with dynamic date
    const info = document.createElement('div');
    info.className = 'grid-info';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = targetDate.toLocaleDateString('en-US', options);
    grid.appendChild(info);
    
    // Find the current clickable day (highest number that's not completed)
    let currentDay = null;
    for (let i = totalDays; i >= 1; i--) {
        if (!completedDays.has(i)) {
            currentDay = i;
            break;
        }
    }
    
    // Generate day cells starting from the end (reverse order)
    for (let i = totalDays; i >= 1; i--) {
        const dayCell = document.createElement('div');
        dayCell.className = 'day-cell';
        dayCell.dataset.day = i;
        dayCell.textContent = i;
        dayCell.style.setProperty('--index', totalDays - i + 1);
        
        // Skip completed days - don't create cells for them
        if (completedDays.has(i)) {
            continue;
        }
        
        // Mark current clickable day
        if (i === currentDay) {
            dayCell.classList.add('current');
        } else {
            dayCell.classList.add('disabled');
        }
        
        // Enhanced click handling with animations
        dayCell.addEventListener('mousedown', function(event) {
            if (parseInt(this.dataset.day) === currentDay) {
                this.classList.add('clicking');
                createClickRipple(this, event);
                createClickSparkles(this);
                
                setTimeout(() => {
                    this.classList.remove('clicking');
                }, 400);
            }
        });
        
        dayCell.addEventListener('click', function() {
            const dayNumber = parseInt(this.dataset.day);
            
            // Only allow clicking on current day
            if (dayNumber !== currentDay) {
                return;
            }
            
            // Add success feedback
            this.classList.add('success-feedback');
            setTimeout(() => {
                this.classList.remove('success-feedback');
            }, 800);
            
            // Mark as completed and celebrate
            completedDays.add(dayNumber);
            this.classList.add('completed', 'celebrating');
            
            // Save progress immediately when day is completed
            saveProgress();
            
            const x = document.createElement('div');
            x.className = 'day-x';
            x.textContent = 'X';
            this.appendChild(x);
            
            // Trigger celebration
            createCelebration();
            
            // Enhanced disappearing sequence
            setTimeout(() => {
                this.classList.remove('celebrating');
                this.classList.add('disappearing');
                setTimeout(() => {
                    this.style.display = 'none';
                    // Regenerate grid to update current day
                    setTimeout(() => {
                        generateDaysGrid();
                    }, 100);
                }, 800);
            }, 1000);
            
            // Update countdown
            updateCountdown();
        });
        
        grid.appendChild(dayCell);
    }
    
    // Update progress display after generating grid
    updateProgressDisplay();
}

function updateTargetDate() {
    const dateInput = document.getElementById('targetDateInput');
    const newDate = dateInput.value;
    
    if (newDate) {
        targetDate = new Date(newDate + 'T00:00:00');
        
        // Update the display text
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = targetDate.toLocaleDateString('en-US', options);
        document.getElementById('currentTarget').textContent = `OUR WEDDING DATE - ${formattedDate}`;
        
        // Clear completed days when changing target date
        completedDays.clear();
        
        // Save the new progress
        saveProgress();
        
        // Regenerate the days grid
        generateDaysGrid();
        
        // Restart countdown
        startCountdown();
    }
}

function initializePage() {
    // Try to load saved progress first
    const progressLoaded = loadProgress();
    
    // Set display text based on (loaded or default) date
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = targetDate.toLocaleDateString('en-US', options);
    document.getElementById('currentTarget').textContent = `OUR WEDDING DATE - ${formattedDate}`;
    
    generateDaysGrid();
    startCountdown();
    
    if (progressLoaded) {
        console.log('Progress loaded successfully');
    }
}

function startCountdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

// Handle orientation change
function handleOrientationChange() {
    setTimeout(() => {
        generateDaysGrid();
    }, 100);
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    
    // Add event listener for update button
    document.getElementById('updateDateBtn').addEventListener('click', updateTargetDate);
    
    // Add event listener for reset button
    document.getElementById('resetProgressBtn').addEventListener('click', resetProgress);
    
    // Add event listener for Enter key on date input
    document.getElementById('targetDateInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            updateTargetDate();
        }
    });
    
    // Add orientation change listener
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);
});

// Save progress when page is about to unload
window.addEventListener('beforeunload', function() {
    saveProgress();
});

// Save progress periodically (every 30 seconds)
setInterval(saveProgress, 30000);
