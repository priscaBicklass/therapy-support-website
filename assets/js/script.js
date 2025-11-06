// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate form submission
            alert('Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
            
            
            // i might use a service like Formspree, Netlify Forms, etc.
        });
    }
});
// Mood Tracker Functionality
class MoodTracker {
    constructor() {
        this.currentMood = null;
        this.currentScore = null;
        this.init();
    }

    init() {
        this.loadMoodHistory();
        this.setupEventListeners();
        this.renderMoodCalendar();
        this.updateStats();
    }

    setupEventListeners() {
        // Mood selection
        document.querySelectorAll('.mood-option').forEach(option => {
            option.addEventListener('click', (e) => {
                this.selectMood(e.target);
            });
        });

        // Save mood
        document.getElementById('saveMood')?.addEventListener('click', () => {
            this.saveMood();
        });
    }

    selectMood(element) {
        // Remove previous selection
        document.querySelectorAll('.mood-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Add selection to clicked element
        element.classList.add('selected');

        this.currentMood = element.dataset.mood;
        this.currentScore = parseInt(element.dataset.score);
    }

    saveMood() {
        if (!this.currentMood) {
            alert('Please select a mood first!');
            return;
        }

        const notes = document.getElementById('moodNotes').value;
        const today = new Date().toDateString();

        const moodEntry = {
            date: today,
            mood: this.currentMood,
            score: this.currentScore,
            notes: notes,
            timestamp: new Date().getTime()
        };

        const history = this.getMoodHistory();
        history.push(moodEntry);
        localStorage.setItem('moodHistory', JSON.stringify(history));

        // Reset form
        document.querySelectorAll('.mood-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        document.getElementById('moodNotes').value = '';
        this.currentMood = null;
        this.currentScore = null;

        // Update display
        this.renderMoodCalendar();
        this.updateStats();

        alert('Mood saved successfully! 🎉');
    }

    getMoodHistory() {
        return JSON.parse(localStorage.getItem('moodHistory')) || [];
    }

    loadMoodHistory() {
        return this.getMoodHistory();
    }

    renderMoodCalendar() {
        const calendar = document.getElementById('moodCalendar');
        const history = this.getMoodHistory();
        
        // Get last 30 days
        const last30Days = this.getLast30Days();
        
        calendar.innerHTML = last30Days.map(day => {
            const entry = history.find(h => {
                const entryDate = new Date(h.date).toDateString();
                return entryDate === day.date.toDateString();
            });

            const moodClass = entry ? `mood-${entry.score}` : 'mood-empty';
            const emoji = entry ? this.getMoodEmoji(entry.score) : '○';
            const title = entry ? `${day.date.toDateString()}: ${entry.mood}` : day.date.toDateString();

            return `<div class="mood-day ${moodClass}" title="${title}">${emoji}</div>`;
        }).join('');
    }

    getLast30Days() {
        const days = [];
        for (let i = 29; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            days.push({ date });
        }
        return days;
    }

    getMoodEmoji(score) {
        const emojis = {
            1: '😰', // Anxious
            2: '😔', // Sad
            3: '🙂', // Neutral
            4: '😊', // Happy
            5: '😄'  // Excited
        };
        return emojis[score] || '○';
    }

    updateStats() {
        const history = this.getMoodHistory();
        const last7Days = history.filter(entry => {
            const entryDate = new Date(entry.timestamp);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return entryDate >= weekAgo;
        });

        // Average mood
        const average = last7Days.length > 0 
            ? (last7Days.reduce((sum, entry) => sum + entry.score, 0) / last7Days.length).toFixed(1)
            : '-';

        document.getElementById('averageMood').textContent = average;
        document.getElementById('weeklyEntries').textContent = last7Days.length;
    }
}

// Initialize mood tracker when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Your existing contact form code...
    
    // Initialize mood tracker if on resources page
    if (document.querySelector('.mood-tracker')) {
        new MoodTracker();
    }
});