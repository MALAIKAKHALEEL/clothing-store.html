function loginUser(email, password) {
  // Simulated login logic
  if (email === 'user@example.com' && password === '123456') {
    localStorage.setItem('loggedIn', true);
    alert('Login successful');
  } else {
    alert('Invalid credentials');
  }
}

function logoutUser() {
  localStorage.removeItem('loggedIn');
  alert('Logged out');
}
