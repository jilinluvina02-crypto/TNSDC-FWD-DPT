document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  let formMessage = document.getElementById('formMessage');

  if (!name || !email || !message) {
    formMessage.style.color = 'red';
    formMessage.textContent = 'Please fill in all fields.';
    return;
  }

  // Simulate form submission (replace with real submission logic)
  formMessage.style.color = '#1abc9c';
  formMessage.textContent = 'Thank you for reaching out, ' + name + '! I will get back to you soon.';
  document.getElementById('contactForm').reset();
});