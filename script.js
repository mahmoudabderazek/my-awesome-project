const emailForm = document.querySelector('.footer__form');
const emailInput = document.getElementById('email');
const yearSpan = document.getElementById('year');

yearSpan.textContent = new Date().getFullYear();

emailForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();

  if (!email) {
    emailInput.focus();
    return;
  }

  const message = document.createElement('p');
  message.className = 'footer__thank-you';
  message.textContent = `Thanks, ${email}! We'll keep you posted.`;

  emailForm.replaceWith(message);
});
