const form = document.querySelector('#enquiry');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const businessEmail = window.ACG_CONTACT?.email?.trim() || '';
  if (!businessEmail) {
    document.querySelector('#form-status').textContent = 'Email enquiries are not connected yet. Add ACG Lightning’s verified email address in js/contact-config.js to activate this form.';
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`ACG Lightning enquiry: ${data.get('interest')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\n${data.get('message')}`);
  window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  document.querySelector('#form-status').textContent = 'Your email app should open with the enquiry prepared.';
});
