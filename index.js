const form = document.getElementById('myForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  let name = document.getElementById('name');
  let email = document.getElementById('email');
  let phone = document.getElementById('phone');
  let password = document.getElementById('password');
  let confirmPassword = document.getElementById('confirmPassword');
  let address = document.getElementById('address');
  let city = document.getElementById('city');
  let state = document.getElementById('state');
  let zip = document.getElementById('zip');

  let nameRegex = /^[a-zA-Z ]+$/;
  let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let phoneRegex = /^[0-9]{10}$/;
  let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  let addressRegex = /^[a-zA-Z0-9\s,.-]+$/;
  let cityRegex = /^[a-zA-Z ]+$/;
  let zipRegex = /^[0-9]{6}$/;

  let isValid = true;

  // Name validation
  if (!nameRegex.test(name.value)) {
    showError(name, 'nameError', 'Invalid name');
    isValid = false;
  } else {
    showSuccess(name, 'nameError');
  }

  // Email validation
  if (!emailRegex.test(email.value)) {
    showError(email, 'emailError', 'Invalid email');
    isValid = false;
  } else {
    showSuccess(email, 'emailError');
  }

  // Phone validation
  if (!phoneRegex.test(phone.value)) {
    showError(phone, 'phoneError', 'Invalid phone number');
    isValid = false;
  } else {
    showSuccess(phone, 'phoneError');
  }

  // Password validation
  if (!passwordRegex.test(password.value)) {
    showError(password, 'passwordError', 'Password must be 8+ chars, 1 upper, 1 lower, 1 number, 1 special char');
    isValid = false;
  } else {
    showSuccess(password, 'passwordError');
  }

  // Confirm Password validation
  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, 'confirmPasswordError', 'Passwords do not match');
    isValid = false;
  } else {
    showSuccess(confirmPassword, 'confirmPasswordError');
  }

  // Address validation
  if (!addressRegex.test(address.value)) {
    showError(address, 'addressError', 'Invalid address');
    isValid = false;
  } else {
    showSuccess(address, 'addressError');
  }

  // City validation
  if (!cityRegex.test(city.value)) {
    showError(city, 'cityError', 'Invalid city');
    isValid = false;
  } else {
    showSuccess(city, 'cityError');
  }

  // State validation
  if (state.value === '') {
    showError(state, 'stateError', 'Please select a state');
    isValid = false;
  } else {
    showSuccess(state, 'stateError');
  }

  // Zip validation
  if (!zipRegex.test(zip.value)) {
    showError(zip, 'zipError', 'Invalid zip code');
    isValid = false;
  } else {
    showSuccess(zip, 'zipError');
  }

  if (isValid) {
    alert('Form submitted successfully!');
  }
}

function showError(input, errorId, message) {
  document.getElementById(errorId).innerText = message;
  input.classList.add('invalid');
  input.classList.remove('valid');
}

function showSuccess(input, errorId) {
  document.getElementById(errorId).innerText = '';
  input.classList.add('valid');
  input.classList.remove('invalid');
}