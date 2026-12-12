
import { supabase } from './supabase.js';

// ======================================
// SCANGRADE AUTHENTICATION
// ======================================

const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const signinButton = document.getElementById('signinButton');
const authMessage = document.getElementById('authMessage');

const googleLogin = document.getElementById('googleLogin');
const githubLogin = document.getElementById('githubLogin');

const forgotPassword = document.getElementById('forgotPassword');
const togglePassword = document.getElementById('togglePassword');


// ======================================
// DISPLAY MESSAGE
// ======================================

function showMessage(message, type = 'error') {
    authMessage.textContent = message;

    authMessage.style.color =
        type === 'success' ? '#26966B' : '#D14343';
}


// ======================================
// LOADING BUTTON
// ======================================

function setLoading(loading) {
    signinButton.disabled = loading;

    signinButton.innerHTML = loading
        ? '<i class="fa-solid fa-spinner fa-spin"></i> Signing in...'
        : 'Sign In <i class="fa-solid fa-arrow-right"></i>';
}


// ======================================
// EMAIL AND PASSWORD LOGIN
// ======================================

loginForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage('Please enter your email and password.');
        return;
    }

    setLoading(true);
    showMessage('');

    try {

        const { data, error } =
            await supabase.auth.signInWithPassword({
                email,
                password
            });

        if (error) {
            throw error;
        }

        showMessage('Login successful! Redirecting...', 'success');

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 800);

    } catch (error) {

        showMessage(error.message || 'Unable to sign in.');

    } finally {

        setLoading(false);

    }

});


// ======================================
// GOOGLE LOGIN
// ======================================

googleLogin.addEventListener('click', async () => {

    try {

        googleLogin.disabled = true;
        showMessage('');

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + '/ScanGrade/dashboard.html'
            }
        });

        if (error) {
            throw error;
        }

    } catch (error) {

        showMessage(error.message || 'Google login failed.');
        googleLogin.disabled = false;

    }

});


// ======================================
// GITHUB LOGIN
// ======================================

githubLogin.addEventListener('click', async () => {

    try {

        githubLogin.disabled = true;
        showMessage('');

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'github',
            options: {
                redirectTo: window.location.origin + '/dashboard.html'
            }
        });

        if (error) {
            throw error;
        }

    } catch (error) {

        showMessage(error.message || 'GitHub login failed.');
        githubLogin.disabled = false;

    }

});


// ======================================
// SHOW / HIDE PASSWORD
// ======================================

togglePassword.addEventListener('click', () => {

    const isPassword =
        passwordInput.type === 'password';

    passwordInput.type =
        isPassword ? 'text' : 'password';

    togglePassword.innerHTML = isPassword
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';

    togglePassword.setAttribute(
        'aria-label',
        isPassword ? 'Hide password' : 'Show password'
    );

});


// ======================================
// FORGOT PASSWORD
// ======================================

forgotPassword.addEventListener('click', async (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {
        showMessage('Please enter your email address first.');
        emailInput.focus();
        return;
    }

    try {

        const { error } =
            await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + '/reset-password.html'
            });

        if (error) {
            throw error;
        }

        showMessage(
            'Password reset link sent! Check your email.',
            'success'
        );

    } catch (error) {

        showMessage(error.message || 'Could not send reset email.');

    }

});


// ======================================
// CHECK EXISTING SESSION
// ======================================

async function checkSession() {

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error(error);
        return;
    }

    if (data.session) {
        window.location.replace('dashboard.html');
    }

}

checkSession();


// ======================================
// AUTH STATE CHANGES
// ======================================

supabase.auth.onAuthStateChange((event, session) => {

    if (
        event === 'SIGNED_IN' &&
        session &&
        !window.location.pathname.endsWith('dashboard.html')
    ) {
        window.location.replace('dashboard.html');
    }

});
