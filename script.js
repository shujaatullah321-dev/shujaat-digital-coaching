// Initialize EmailJS once the page is ready. Replace with your public key.
document.addEventListener('DOMContentLoaded', function () {
  // Initialize EmailJS with your public key.  See: https://dashboard.emailjs.com/admin/account
  // We use the same EmailJS account that powers the Halal CRM, so this key is safe to expose here.
  emailjs.init('SYlgS9e9uxGs1BfT');

  // Local storage helpers are not used in this simplified version.
  // Send captured lead to your inbox via EmailJS.  This uses the existing
  // "Contact Us" template in your EmailJS account to deliver sign‑up details
  // directly to shujaatullah321@gmail.com.  No additional templates are
  // required because the subscription tier only allows two templates.
  function sendLeadEmail(name, email) {
    const serviceId = 'service_dzgaiqf';
    const templateId = 'template_fkx2yow';
    const params = {
      name: name,
      email: email,
      to_email: 'shujaatullah321@gmail.com',
      title: 'New Contact',
      message: 'A new lead has requested more information about the coaching program.',
      time: new Date().toLocaleString()
    };
    return emailjs.send(serviceId, templateId, params);
  }

  // Handle sign up
  const signupForm = document.getElementById('signupForm');
  const signupMsg = document.getElementById('signupMsg');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim().toLowerCase();
      // Password field removed; validation occurs below.
      // We no longer store signups or check for existing users; we simply email the lead.
      if (!name || !email) {
        signupMsg.textContent = 'Please provide both your name and email.';
        signupMsg.style.color = '#e63946';
        return;
      }
      sendLeadEmail(name, email)
        .then(function () {
          signupMsg.textContent = 'Thank you! We will be in touch soon.';
          signupMsg.style.color = '#1d3557';
          signupForm.reset();
        })
        .catch(function (error) {
          signupMsg.textContent = 'Error sending your details. Please try again.';
          signupMsg.style.color = '#e63946';
          console.error('Error sending lead email', error);
        });
    });
  }

  // Removed login functionality entirely as we do not support account sign in.
});