
import { supabase } from './supabase.js';

// Dashboard elements
const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const userAvatar = document.getElementById('userAvatar');
const welcomeName = document.getElementById('welcomeName');

const logoutButton = document.getElementById('logoutButton');
const menuButton = document.getElementById('menuButton');
const sidebar = document.getElementById('sidebar');

// Check login and load teacher details
async function loadDashboard() {
    try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        const session = data.session;

        if (!session) {
            window.location.replace('index.html');
            return;
        }

        const user = session.user;

        const fullName =
            user.user_metadata?.full_name ||
            user.user_metadata?.name ||
            user.email?.split('@')[0] ||
            'Teacher';

        const email = user.email || '';

        if (userName) userName.textContent = fullName;
        if (welcomeName) welcomeName.textContent = fullName;
        if (userEmail) userEmail.textContent = email;

        if (userAvatar) {
            userAvatar.textContent = fullName.charAt(0).toUpperCase();
        }

    } catch (error) {
        console.error('Dashboard error:', error);
        alert('Unable to load your dashboard. Please sign in again.');
        window.location.replace('index.html');
    }
}

// Logout
if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
        logoutButton.disabled = true;
        logoutButton.textContent = 'Signing out...';

        const { error } = await supabase.auth.signOut();

        if (error) {
            alert(error.message);
            logoutButton.disabled = false;
            logoutButton.textContent = 'Logout';
            return;
        }

        window.location.replace('index.html');
    });
}

// Mobile sidebar
if (menuButton && sidebar) {
    menuButton.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    document.addEventListener('click', (event) => {
        if (
            sidebar.classList.contains('open') &&
            !sidebar.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            sidebar.classList.remove('open');
        }
    });
}

// Temporary actions until their pages are created
const upcomingButtons = [
    'uploadPaperButton',
    'createExamButton',
    'addStudentButton',
    'checkPaperButton'
];

upcomingButtons.forEach((id) => {
    const button = document.getElementById(id);

    if (button) {
        button.addEventListener('click', () => {
            alert('This feature is coming soon!');
        });
    }
});

// Initial dashboard values
[
    'totalStudents',
    'totalExams',
    'checkedPapers',
    'pendingPapers'
].forEach((id) => {
    const element = document.getElementById(id);
    if (element) element.textContent = '0';
});

// Start dashboard
loadDashboard();
