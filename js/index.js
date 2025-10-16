const quotes = [
  {
    quote: "Resentment is like drinking poison and waiting for your enemies to die.",
    author: "Nelson Mandela"
  },
  {
    quote: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde"
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    quote: "We accept the love we think we deserve.",
    author: "Stephen Chbosky"
  },
  {
    quote: "Happiness depends upon ourselves.",
    author: "Aristotle"
  }
];

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote");

let lastQuoteIndex = -1;

function getRandomQuote() {
  let index;

  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === lastQuoteIndex);

  lastQuoteIndex = index;

  const selected = quotes[index];

  quoteText.style.display = "block";
  quoteAuthor.style.display = "block";

  quoteText.textContent = `"${selected.quote}"`;
  quoteAuthor.textContent = `-- ${selected.author}`;
}

newQuoteBtn.addEventListener("click", getRandomQuote);
