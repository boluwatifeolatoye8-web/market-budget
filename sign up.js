let userInfo = JSON.parse(localStorage.getItem('info')) || [];

const signUp = () => {
  let errorMsg = document.getElementById('errorMsg');
  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (firstName === "" || lastName === "" || email === "" || password === "") {
    errorMsg.style.display = "block";
    setTimeout(() => {
      errorMsg.style.display = "none";
    }, 5000);
  } else {
    let user = { firstName, lastName, email, password };
    const found = userInfo.find((u) => u.email === email);
    if(found){
      alert('User already exists');
    }else{
      userInfo.push(user);
      localStorage.setItem('info', JSON.stringify(userInfo));

      document.getElementById('firstName').value = ''
      document.getElementById('lastName').value = ''
      document.getElementById('email').value = ''
      document.getElementById('password').value = ''
      document.getElementById('status-message').textContent = 'Account created. Redirecting...';
      setTimeout(() => {
        window.location.href = "index.html";
      }, 5000);
    }
  }
}

document.getElementById('signup-form').addEventListener('submit', (event) => {
  event.preventDefault();
  signUp();
});

document.querySelectorAll('.toggle-password').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.getAttribute('aria-controls'));
    const showingPassword = input.type === 'password';

    input.type = showingPassword ? 'text' : 'password';
    button.textContent = showingPassword ? 'Hide' : 'Show';
    button.setAttribute('aria-label', showingPassword ? 'Hide password' : 'Show password');
  });
});