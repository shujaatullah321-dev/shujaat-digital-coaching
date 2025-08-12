// Initialize EmailJS once the page is ready. Replace with your public key.
document.addEventListener('DOMContentLoaded', function () {
  // Replace this with your own EmailJS public key.  See: https://dashboard.emailjs.com/admin/account
  // Example: emailjs.init('SYlgS9e9uxGs1BfT');
  emailjs.init('YOUR_PUBLIC_KEY');

  // Local storage helpers
  function getUsers() {
    return JSON.parse(localStorage.getItem('coachingUsers')) || [];
  }
  function setUsers(users) {
    localStorage.setItem('coachingUsers', JSON.stringify(users));
  }
  // Send captured lead to your inbox via EmailJS.  You'll need to set up a
  // service and template in your EmailJS dashboard and replace the IDs below.
  function sendLeadEmail(name, email) {
    // Set these identifiers from your EmailJS account
    const serviceId = 'YOUR_SERVICE_ID';
    const templateId = 'YOUR_TEMPLATE_ID';
    const params = {
      user_name: name,
      user_email: email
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