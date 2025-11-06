// Quotes Database
const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        category: "motivation"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "positivity"
    },
    {
        text: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius",
        category: "perseverance"
    },
    {
        text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.",
        author: "Thich Nhat Hanh",
        category: "mindfulness"
    },
    {
        text: "You are never too old to set another goal or to dream a new dream.",
        author: "C.S. Lewis",
        category: "motivation"
    },
    {
        text: "Happiness is not something ready made. It comes from your own actions.",
        author: "Dalai Lama",
        category: "positivity"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins",
        category: "motivation"
    },
    {
        text: "In the middle of difficulty lies opportunity.",
        author: "Albert Einstein",
        category: "perseverance"
    },
    {
        text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",
        author: "Thich Nhat Hanh",
        category: "mindfulness"
    },
    {
        text: "You yourself, as much as anybody in the entire universe, deserve your love and affection.",
        author: "Buddha",
        category: "positivity"
    },
    {
        text: "The journey of a thousand miles begins with one step.",
        author: "Lao Tzu",
        category: "perseverance"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson",
        category: "motivation"
    },
    {
        text: "Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure.",
        author: "Oprah Winfrey",
        category: "mindfulness"
    },
    {
        text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
        author: "Ralph Waldo Emerson",
        category: "positivity"
    },
    {
        text: "Our greatest glory is not in never falling, but in rising every time we fall.",
        author: "Confucius",
        category: "perseverance"
    }
];

class QuoteManager {
    constructor() {
        this.currentQuoteIndex = 0;
        this.autoPlayInterval = null;
        this.autoPlayEnabled = true;
        this.currentCategory = 'all';
        this.init();
    }

    init() {
        this.displayRandomQuote();
        this.setupEventListeners();
        this.loadSavedQuotes();
        this.startAutoPlay();
    }

    setupEventListeners() {
        // New quote button
        document.getElementById('newQuote').addEventListener('click', () => {
            this.displayRandomQuote();
        });

        // Auto play toggle
        document.getElementById('autoPlay').addEventListener('click', () => {
            this.toggleAutoPlay();
        });

        // Save quote button
        document.getElementById('saveQuote').addEventListener('click', () => {
            this.saveCurrentQuote();
        });

        // Category filters
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterByCategory(e.target.dataset.category);
                // Update active button
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    getFilteredQuotes() {
        if (this.currentCategory === 'all') {
            return quotes;
        }
        return quotes.filter(quote => quote.category === this.currentCategory);
    }

    displayRandomQuote() {
        const filteredQuotes = this.getFilteredQuotes();
        const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
        const quote = filteredQuotes[randomIndex];
        
        const quoteElement = document.getElementById('currentQuote');
        const authorElement = document.getElementById('currentAuthor');
        
        // Add transition effect
        quoteElement.classList.remove('quote-transition');
        authorElement.classList.remove('quote-transition');
        
        setTimeout(() => {
            quoteElement.textContent = `"${quote.text}"`;
            authorElement.textContent = `- ${quote.author}`;
            
            quoteElement.classList.add('quote-transition');
            authorElement.classList.add('quote-transition');
        }, 100);
    }

    toggleAutoPlay() {
        const button = document.getElementById('autoPlay');
        
        if (this.autoPlayEnabled) {
            this.stopAutoPlay();
            button.textContent = 'Auto Play: OFF';
            button.style.background = '#ff6b6b';
        } else {
            this.startAutoPlay();
            button.textContent = 'Auto Play: ON';
            button.style.background = '#4a90e2';
        }
        
        this.autoPlayEnabled = !this.autoPlayEnabled;
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.displayRandomQuote();
        }, 8000); // Change quote every 8 seconds
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    saveCurrentQuote() {
        const quoteText = document.getElementById('currentQuote').textContent;
        const quoteAuthor = document.getElementById('currentAuthor').textContent;
        
        const quote = {
            text: quoteText.replace(/"/g, ''), // Remove quotes
            author: quoteAuthor.replace('- ', ''), // Remove dash
            timestamp: new Date().toISOString()
        };
        
        const savedQuotes = this.getSavedQuotes();
        savedQuotes.push(quote);
        localStorage.setItem('savedQuotes', JSON.stringify(savedQuotes));
        
        this.loadSavedQuotes();
        alert('Quote saved! 💫');
    }

    getSavedQuotes() {
        return JSON.parse(localStorage.getItem('savedQuotes')) || [];
    }

    loadSavedQuotes() {
        const savedQuotes = this.getSavedQuotes();
        const container = document.getElementById('savedQuotesList');
        
        if (savedQuotes.length === 0) {
            container.innerHTML = '<div class="empty-saved">No saved quotes yet. Save your favorites to see them here!</div>';
            return;
        }
        
        container.innerHTML = savedQuotes.map((quote, index) => `
            <div class="saved-quote-item">
                <div class="saved-quote-text">
                    "${quote.text}" - ${quote.author}
                </div>
                <button class="remove-quote" data-index="${index}">×</button>
            </div>
        `).join('');
        
        // Add event listeners to remove buttons
        container.querySelectorAll('.remove-quote').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.removeSavedQuote(parseInt(e.target.dataset.index));
            });
        });
    }

    removeSavedQuote(index) {
        const savedQuotes = this.getSavedQuotes();
        savedQuotes.splice(index, 1);
        localStorage.setItem('savedQuotes', JSON.stringify(savedQuotes));
        this.loadSavedQuotes();
    }

    filterByCategory(category) {
        this.currentCategory = category;
        this.displayRandomQuote();
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    new QuoteManager();
});