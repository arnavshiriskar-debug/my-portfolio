const form = document.getElementById('form');
const popup = document.getElementById('popup');

function showPopup(show) {
  popup.hidden = !show;
}

function addRecommendation() {
  const name = document.getElementById('name').value.trim();
  const text = document.getElementById('text').value.trim();
  if (!text) return;

  const quote = document.createElement('blockquote');
  quote.className = 'recommendation';
  quote.textContent = `“${text}”`;
  const cite = document.createElement('cite');
  cite.textContent = name || 'Anonymous';
  quote.appendChild(cite);
  document.getElementById('list').appendChild(quote);

  form.reset();
  showPopup(true);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  addRecommendation();
});

document.getElementById('close').addEventListener('click', () => showPopup(false));
