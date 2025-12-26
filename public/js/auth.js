const authForm = document.getElementById('auth-form');
const nameGroup = document.getElementById('name-group');
const pageTitle = document.getElementById('page-title');
const pageSubtitle = document.getElementById('page-subtitle');
const submitBtn = document.getElementById('submit-btn');
const toggleAuth = document.getElementById('toggle-auth');

let isLogin = true;

toggleAuth.addEventListener('click', () => {
    isLogin = !isLogin;
    if (isLogin) {
        nameGroup.style.display = 'none';
        pageTitle.textContent = 'Login';
        pageSubtitle.textContent = 'Get access to your Orders, Wishlist and Recommendations';
        submitBtn.textContent = 'Login';
        toggleAuth.textContent = 'New to Flipkart? Create an account';
        document.getElementById('name').removeAttribute('required');
    } else {
        nameGroup.style.display = 'flex';
        pageTitle.textContent = 'Looks like you\'re new here!';
        pageSubtitle.textContent = 'Sign up with your mobile number to get started';
        submitBtn.textContent = 'Continue';
        toggleAuth.textContent = 'Existing User? Log in';
        document.getElementById('name').setAttribute('required', 'true');
    }
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value;

    const endpoint = isLogin ? '/api/login' : '/api/register';
    const body = isLogin ? { email, password } : { name, email, password };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (response.ok) {
            if (isLogin) {
                // Save user info
                localStorage.setItem('user', JSON.stringify(data.user));
                alert('Login Successful!');
                window.location.href = '/';
            } else {
                alert('Registration Successful! Please Login.');
                toggleAuth.click(); // Switch to login view
            }
        } else {
            alert(data.error || 'Something went wrong');
        }
    } catch (err) {
        console.error(err);
        alert('Network Error');
    }
});
