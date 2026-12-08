// Delegate to document so email controls survive PJAX navigation.
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy-email]');
  if (!button) return;
  const status = button.closest('.reader-contact').querySelector('.contact-status');
  button.disabled = true;
  button.textContent = 'Copying…';
  status.textContent = '';
  status.removeAttribute('data-state');
  try {
    await navigator.clipboard.writeText(button.dataset.copyEmail);
    button.textContent = 'Copied!';
    button.dataset.state = 'success';
    status.dataset.state = 'success';
    status.textContent = 'Email address copied. Paste it into your email service to send a note.';
  } catch (_) {
    button.textContent = 'Try copying again';
    delete button.dataset.state;
    status.dataset.state = 'error';
    status.textContent = 'Could not copy automatically. Select and copy hello@pixeldango.com above.';
  } finally {
    button.disabled = false;
  }
});
