// Initialize EmailJS once the page is ready. Replace with your public key.
document.addEventListener('DOMContentLoaded', function () {
  // Initialize EmailJS with your public key.  See: https://dashboard.emailjs.com/admin/account
  // We use the same EmailJS account that powers the Halal CRM, so this key is safe to expose here.
  emailjs.init('SYlgS9e9uxGs1BfT');

  // Local storage helpers
  function getUsers() {
    return JSON.parse(localStorage.getItem('coachingUsers')) || [];
  }
  function setUsers(users) {
    localStorage.setItem('coachingUsers', JSON.stringify(users));
  }
  // Send captured lead to your inbox via EmailJS.  This uses the existing
  // "Contact Us" template in your EmailJS account to deliver sign‑up details
  // directly to shujaatullah321@gmail.com.  No additional templates are
  // required because the subscription tier only allows two templates.
  function sendLeadEmail(name, email) {
    const serviceId = 'service_dzgaiqf';
    const templateId = 'template_fkx2yow';
    const params = {
      // These variables correspond to the placeholders defined in your
      // "Contact Us" template. They populate the email content and
      // headers appropriately.  In addition to the lead's details, we
      // explicitly set the destination email so every signup is sent
      // straight to the owner of this coaching program.
      name: name,
      email: email,
      // Send the notification to your own inbox.  The `to_email` variable
      // must exist in your EmailJS template settings.  See the EmailJS docs
      // for guidance on adding dynamic variables to the recipient field.
      to_email: 'shujaatullah321@gmail.com',
      title: 'New Signup',
      message: 'A new user has signed up for the coaching program.',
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
      const password = document.getElementById('signupPassword').value;
      if (!name || !email || !password) {
        signupMsg.textContent = 'Please fill all fields.';
        signupMsg.style.color = '#e63946';
        return;
      }
      let users = getUsers();
      // Check if user already exists
      if (users.find(function (u) { return u.email === email; })) {
        signupMsg.textContent = 'This email is already registered. Please log in.';
        signupMsg.style.color = '#e63946';
        return;
      }
      // Add user
      users.push({ name: name, email: email, password: password });
      setUsers(users);
      // Send lead email
      sendLeadEmail(name, email)
        .then(function () {
          console.log('Lead email sent successfully');
        })
        .catch(function (error) {
          console.error('Error sending lead email', error);
        });
      // Show success message
      signupMsg.textContent = 'Thank you for signing up! We will be in touch soon.';
      signupMsg.style.color = '#1d3557';
      signupForm.reset();
    });
  }

  // Handle login
  const loginForm = document.getElementById('loginForm');
  const loginMsg = document.getElementById('loginMsg');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const users = getUsers();
      const user = users.find(function (u) { return u.email === email; });
      if (!user) {
        loginMsg.textContent = 'No account found with this email. Please sign up first.';
        loginMsg.style.color = '#e63946';
        return;
      }
      if (user.password !== password) {
        loginMsg.textContent = 'Incorrect password.';
        loginMsg.style.color = '#e63946';
        return;
      }
      loginMsg.textContent = 'Welcome back, ' + user.name + '!';
      loginMsg.style.color = '#1d3557';
      loginForm.reset();
    });
  }
});