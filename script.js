const quotes = [
    "Code is like humor. When you have to explain it, it’s bad. — Cory House",
    "Experience is the name everyone gives to their mistakes. — Oscar Wilde",
    "In order to be irreplaceable, one must always be different. — Coco Chanel",
    "Java is to JavaScript what car is to Carpet. — Chris Heilmann",
    "Simplicity is the soul of efficiency. — Austin Freeman",
    "Before software can be reusable it first has to be usable. — Ralph Johnson",
    "Make it work, make it right, make it fast. — Kent Beck",
    "The best error message is the one that never shows up. — Thomas Fuchs",
    "Motivation is what gets you started. Habit is what keeps you going. — Jim Ryun",
    "Opportunities don't happen, you create them. — Chris Grosser"
];

const quoteBox = document.getElementById('quote');
const newQuoteBtn = document.getElementById('new-quote');

function getRandomQuote() {
    const index = Math.floor(Math.random() * quotes.length);
    return quotes[index];
}

newQuoteBtn.addEventListener('click', () => {
    quoteBox.textContent = getRandomQuote();
});