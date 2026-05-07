document.addEventListener('DOMContentLoaded', () => {
    // Login form handling
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', 'مدیر عطر نیلوفر');
            window.location.href = 'dashboard.html';
        });
    }

    // Signup form handling
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('ثبت‌نام با موفقیت انجام شد. اکنون وارد شوید.');
            window.location.href = 'index.html';
        });
    }

    // Dashboard handling
    const dashboardHeader = document.querySelector('.header h1');
    if (dashboardHeader && window.location.pathname.includes('dashboard.html')) {
        const userName = localStorage.getItem('userName') || 'کاربر';
        document.getElementById('display-name').textContent = userName;
        document.getElementById('welcome-name').textContent = userName;
        document.getElementById('avatar-letter').textContent = userName.charAt(0);
    }
});

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}
