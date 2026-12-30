const db = supabase.createClient('https://qpwlolvkehxkmhsfjiob.supabase.co', 'sb_publishable_2UAHK3fSc28LOxAqb0wSQg_kFDOM9Uf');
const form = document.getElementById('form');
const popup = document.getElementById('popup');

function showPopup(show) {
  popup.hidden = !show;
}

function display({ name, message }) {
  const quote = document.createElement('blockquote');
  quote.className = 'recommendation';
  quote.textContent = `“${message}”`;
  const cite = document.createElement('cite');
  cite.textContent = name || 'Anonymous';
  quote.appendChild(cite);
  document.getElementById('list').appendChild(quote);
}

async function addRecommendation() {
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('text').value.trim();
  if (!message) return;
  const { error } = await db.from('recommendations').insert({ name, message });
  if (error) return alert('Could not send. Please try again.');
  form.reset();
  showPopup(true);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  addRecommendation();
});
document.getElementById('close').addEventListener('click', () => showPopup(false));

db.from('recommendations').select('name, message').order('id')
  .then(({ data }) => (data || []).forEach(display));