document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  let ok = true;

  // Clear previous errors
  document.querySelectorAll('.error').forEach(el => el.textContent = '');

  if(!email.value.trim()){
    email.nextElementSibling.textContent = 'Please enter your email.';
    ok = false;
  } else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){
    email.nextElementSibling.textContent = 'Enter a valid email address.';
    ok = false;
  }

  if(!password.value){
    password.nextElementSibling.textContent = 'Please enter your password.';
    ok = false;
  } else if(password.value.length < 6){
    password.nextElementSibling.textContent = 'Password must be at least 6 characters.';
    ok = false;
  }

  if(!ok) return;

  // Demo behavior: show a success message (replace with real auth call)
  alert('Login successful (demo)');
  // Optionally redirect or clear the form
  // window.location.href = '/dashboard.html';
});
