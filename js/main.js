const firstName = document.querySelector('#firstNameInput');
const lastName = document.querySelector('#lastNameInput');
const emailAddress = document.querySelector('#emailInput');
const passwordInput = document.querySelector('#passwordInput');
// Errores
const firstNameError = document.querySelector('#firstNameError');
const lastNameError = document.querySelector('#lastNameError');
const emailError = document.querySelector('#emailError');
const passwordError = document.querySelector('#passwordError');
const btn = document.querySelector('.btn');

btn.addEventListener('click', (e) => {
  e.preventDefault();
  validateEmpty(
    firstName.value,
    firstName,
    firstNameError,
    'First Name cannot be empty'
  );
  validateEmpty(
    lastName.value,
    lastName,
    lastNameError,
    'Last Name cannot be empty'
  );
  validateEmail(emailAddress.value, emailAddress, emailError);
  validateEmpty(
    passwordInput.value,
    passwordInput,
    passwordError,
    'Password cannot be empty'
  );
});

function validateEmail(valueInput, divInput, divError) {
  const emailRegex =
    /^(?=.{1,64}@)(?=.{3,254}$)[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
  if (emailRegex.test(valueInput)) {
    hideError(divInput, divError);
  } else {
    showError(divInput, divError, 'Looks like this is not an email');
  }
}

function validateEmpty(valueInput, divInput, divError, nameInput) {
  if (valueInput.length === 0) {
    showError(divInput, divError, nameInput);
  } else {
    hideError(divInput, divError);
  }
}

function showError(divInput, divError, error) {
  divInput.style.border = '1px solid hsl(0, 100%, 74%)';
  divError.innerHTML = `
             <img
                src="./images/icon-error.svg"
                class="icon-error"
                alt="icon-error"
              />
              <p class="error">${error}</p>

  `;
}

function hideError(divInput, divError) {
  divInput.style.border = '1px solid hsl(154, 59%, 51%)';
  divError.innerHTML = '';
}
