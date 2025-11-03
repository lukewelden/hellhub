import './App.css'
import './LoginCard.css'

function LoginCard() {

  function validatePassword(password) {
    const minChars = document.getElementById('minChars');
    const upperCase = document.getElementById('upperCase');
    const lowerCase = document.getElementById('lowerCase');
    const number = document.getElementById('number');
    const specialChar = document.getElementById('specialChar');

    // Validate minimum characters
    if (password.length >= 8) {
      minChars.classList.remove('invalid');
      minChars.classList.add('valid');
    } else {
      minChars.classList.remove('valid');
      minChars.classList.add('invalid');
    }

    // Validate uppercase letters
    if (/[A-Z]/.test(password)) {
      upperCase.classList.remove('invalid');
      upperCase.classList.add('valid');
    } else {
      upperCase.classList.remove('valid');
      upperCase.classList.add('invalid');
    }

    // Validate lowercase letters
    if (/[a-z]/.test(password)) {
      lowerCase.classList.remove('invalid');
      lowerCase.classList.add('valid');
    } else {
      lowerCase.classList.remove('valid');
      lowerCase.classList.add('invalid');
    }
    
    // Validate numbers
    if (/[0-9]/.test(password)) {
      number.classList.remove('invalid');
      number.classList.add('valid');
    } else {
      number.classList.remove('valid');
      number.classList.add('invalid');
    }

    // Validate special characters
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      specialChar.classList.remove('invalid');
      specialChar.classList.add('valid');
    } else {
      specialChar.classList.remove('valid');
      specialChar.classList.add('invalid');
    }
  }

  function validateWeakPassword(password) {
    // This function can be implemented to provide additional weak password checks
    const weakPasswords = ['password', '12345678', 'qwerty', 'letmein', 'welcome'];

    if (weakPasswords.includes(password.toLowerCase())) {
      alert('Your password is too weak. Please choose a stronger password.');
    }

  }

  return (
    <>
      <div className='container'>
        <h2>Sign Up</h2>
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" placeholder="hello@gmail.com" required/>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" placeholder="••••••••" onInput={e => validatePassword(e.target.value)} onChange={e => validateWeakPassword(e.target.value)} required/>

        <h6>Password must contain:</h6>
        <ul>
          <li id='minChars' className='invalid'>At least 8 characters</li>
          <li id='upperCase' className='invalid'>At least one capital letter</li>
          <li id='lowerCase' className='invalid'>At least one lowercase letter</li>
          <li id='number' className='invalid'>At least one number</li>
          <li id='specialChar' className='invalid'>At least one special character</li>
        </ul>

        <button type="submit">Continue</button>

        <h3>or</h3>

        <div className="social-login">
          <button>
            <img src="https://raw.githubusercontent.com/gilbarbara/logos/master/logos/google-icon.svg" alt="Google" width="20" />
          </button>
          <button>
            <img src="https://raw.githubusercontent.com/gilbarbara/logos/master/logos/github-icon.svg" alt="GitHub" width="20" />
          </button>
          <button>
            <img src="https://raw.githubusercontent.com/gilbarbara/logos/master/logos/microsoft-icon.svg" alt="Microsoft" width="20" />
          </button>
        </div>

        <div className="login-redirect">
          <p>Already have an account? <a href="/login">Log In</a></p>
        </div>

      </div>  
    </>
  )
}

export default LoginCard
