document.getElementById('contact-form')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.textContent = "Thanks! We'll let you know as soon as Drink Your Cup is ready.";
  this.reset();
});
