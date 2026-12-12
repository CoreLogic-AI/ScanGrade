
import { supabase } from './supabase.js';

const signupForm = document.getElementById('signupForm');

const fullName = document.getElementById('fullName');
const email = document.getElementById('signupEmail');
const password = document.getElementById('signupPassword');
const confirmPassword = document.getElementById('confirmPassword');

const signupButton = document.getElementById('signupButton');
const message = document.getElementById('signupMessage');

const googleButton = document.getElementById('googleSignup');
const githubButton = document.getElementById('githubSignup');

const togglePassword = document.getElementById('toggleSignupPassword');

function showMessage(text, type = 'error') {
    message.textContent = text;
    message.style.color = type === 'success' ? '#26966B' : '#D14343';
}

function setLoading(loading) {
    signupButton.disabled = loading;

    signupButton.innerHTML = loading
        ? '<i class="fa-solid fa-spinner fa-spin"></i> Creating account...'
        : 'Create Account <i class="fa-solid fa-arrow-right"></i>';
}


// EMAIL SIGNUP

signupForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const name = fullName.value.trim();
    const userEmail = email.value.trim();
    const userPassword = password.value;
    const confirm = confirmPassword.value;

    if (!name) {
        showMessage('Please enter your full name.');
        return;
    }

    if (userPassword.length < 8) {
        showMessage('Password must contain at least 8 characters.');
        return;
    }

    if (userPassword !== confirm) {
        showMessage('Passwords do not match.');
        return;
    }

    setLoading(true);
    showMessage('');

    try {

        const { data, error } = await supabase.auth.signUp({
            email: userEmail,
            password: userPassword,
            options: {
                data: {
                    full_name: name
                }
            }
        });

        if (error) throw error;

        if (data.session) {
            showMessage('Account created! Redirecting...', 'success');

            window.location.replace('dashboard.html');
        } else {
            showMessage(
                'Account created! Please verify your email before signing in.',
                'success'
            );
        }

    } catch (error) {

        showMessage(error.message || 'Signup failed.');

    } finally {

        setLoading(false);

    }

});


// GOOGLE SIGNUP

googleButton.addEventListener('click', async () => {

    try {

        googleButton.disabled = true;

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + '/dashboard.html'
            }
        });

        if (error) throw error;

    } catch (error) {

        showMessage(error.message || 'Google signup failed.');
        googleButton.disabled = false;

    }

});


// GITHUB SIGNUP

githubButton.addEventListener('click', async () => {

    try {

        githubButton.disabled = true;

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'github',
            options: {
                redirectTo: window.location.origin + '/dashboard.html'
            }
        });

        if (error) throw error;

    } catch (error) {

        showMessage(error.message || 'GitHub signup failed.');
        githubButton.disabled = false;

    }

});


// SHOW / HIDE PASSWORD

togglePassword.addEventListener('click', () => {

    const hidden = password.type === 'password';

    password.type = hidden ? 'text' : 'password';

    togglePassword.innerHTML = hidden
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';

});


// CHECK EXISTING SESSION

async function checkSession() {

    const { data } = await supabase.auth.getSession();

    if (data.session) {
        window.location.replace('dashboard.html');
    }

}

checkSession();
