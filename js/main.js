const navbar = document.querySelector('.navbar');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('[data-counter]');

const activateReveal = () => {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      item.classList.add('active');
    }
  });
};

const animateCounters = () => {
  counters.forEach((counter) => {
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60 && !counter.dataset.started) {
      counter.dataset.started = 'true';
      const target = Number(counter.dataset.counter);
      let current = 0;
      const step = Math.ceil(target / 80);
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        counter.textContent = target >= 1000 ? current.toLocaleString() : current;
      }, 20);
    }
  });
};

const handleScroll = () => {
  if (!navbar) return;
  if (window.scrollY > 10) {
    navbar.classList.add('shrink');
  } else {
    navbar.classList.remove('shrink');
  }
  activateReveal();
  animateCounters();
};

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', () => {
  activateReveal();
  animateCounters();
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = contactForm.querySelector('button');
    button.textContent = 'Submitting...';
    button.disabled = true;

    setTimeout(() => {
      button.textContent = 'Submit Request';
      button.disabled = false;
      contactForm.reset();
      alert('Thanks for reaching out! Our team will contact you soon.');
    }, 1200);
  });
}
