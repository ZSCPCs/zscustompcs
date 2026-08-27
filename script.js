const form = document.querySelector('#build-form');
const priceOutput = document.querySelector('#price-output');
const note = document.querySelector('#form-note');
const fields = [...form.querySelectorAll('select, input')];

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

function updateEstimate() {
  const extras = fields.reduce((total, field) => total + ((field.type !== 'checkbox' || field.checked) ? Number(field.value || 0) : 0), 0);
  priceOutput.textContent = formatPrice(150 + extras);
}

fields.forEach(field => field.addEventListener('change', updateEstimate));
form.addEventListener('submit', event => {
  event.preventDefault();
  note.textContent = 'Your selected parts are priced above. The next step is connecting a secure checkout and order form.';
});

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.querySelector('#year').textContent = new Date().getFullYear();
updateEstimate();
