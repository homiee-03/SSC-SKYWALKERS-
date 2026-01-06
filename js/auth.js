const roleButtons = document.querySelectorAll('[data-role]');
roleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    roleButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const roleInput = document.querySelector('#selected-role');
    if (roleInput) {
      roleInput.value = button.dataset.role;
    }
  });
});

const authForms = document.querySelectorAll('.auth-form');
authForms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = form.querySelector('input[type="email"]');
    const password = form.querySelector('input[type="password"]');

    if (!email.value || !password.value || password.value.length < 6) {
      alert('Please enter a valid email and password (min 6 characters).');
      return;
    }

    // TODO: Integrate backend API for authentication.
    alert('Authentication successful! (Frontend-only demo)');
    form.reset();
  });
});
