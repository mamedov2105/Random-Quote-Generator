const API_URL = 'https://dummyjson.com/quotes/random';  // random quote API

// Backup quotes, used if the API does not answer
const quotes = [
  { text: 'Not all those who wander are lost.', author: 'J. R. R. Tolkien' },
  { text: 'All we have to decide is what to do with the time that is given us.', author: 'J. R. R. Tolkien' },
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'It always seems impossible until it is done.', author: 'Nelson Mandela' },
  { text: 'I think, therefore I am.', author: 'René Descartes' },
  { text: 'The unexamined life is not worth living.', author: 'Socrates' },
  { text: 'Well done is better than well said.', author: 'Benjamin Franklin' },
  { text: 'Fortune favors the bold.', author: 'Virgil' },
  { text: 'The journey of a thousand miles begins with a single step.', author: 'Lao Tzu' },
  { text: 'Knowledge is power.', author: 'Francis Bacon' },
  { text: 'Imagination is more important than knowledge.', author: 'Albert Einstein' },
  { text: 'The only thing we have to fear is fear itself.', author: 'Franklin D. Roosevelt' },
  { text: 'That which does not kill us makes us stronger.', author: 'Friedrich Nietzsche' },
  { text: 'To be, or not to be, that is the question.', author: 'William Shakespeare' }
];

const textEl = document.getElementById('text');
const authorEl = document.getElementById('author');
const newBtn = document.getElementById('new');
const copyBtn = document.getElementById('copy');

let currentQuote = quotes[0];

// 1) Ask the API for a random quote
async function getFromApi() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('API error ' + res.status);
  const data = await res.json();
  return { text: data.quote, author: data.author };
}

// 2) Take a random quote from the backup list
function getFromList() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

async function getQuote() {
  try {
    return await getFromApi();
  } catch (e) {
    return getFromList();
  }
}

function show(quote) {
  currentQuote = quote;
  textEl.textContent = quote.text;
  authorEl.textContent = '— ' + quote.author;

  // restart the fade animation
  textEl.classList.remove('fade');
  void textEl.offsetWidth;
  textEl.classList.add('fade');
}

async function showQuote() {
  newBtn.disabled = true;
  newBtn.textContent = 'Loading...';
  show(await getQuote());
  newBtn.disabled = false;
  newBtn.textContent = 'Random Quote';
}

// Copy the current quote and its author
async function copyQuote() {
  const textToCopy = '"' + currentQuote.text + '" — ' + currentQuote.author;
  try {
    await navigator.clipboard.writeText(textToCopy);
  } catch (e) {
    // fallback for browsers without clipboard access
    const area = document.createElement('textarea');
    area.value = textToCopy;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  copyBtn.textContent = 'Copied!';
  setTimeout(function () {
    copyBtn.textContent = 'Copy';
  }, 1500);
}

newBtn.addEventListener('click', showQuote);
copyBtn.addEventListener('click', copyQuote);
showQuote();