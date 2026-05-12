// Authentication and Credential Management
export function initAuth(showToast) {
    let adminUser = 'Hamza Rasool';
    let adminPass = 'hamza123';

    const loginForm = document.getElementById('login-form');
    const loginScreen = document.getElementById('login-screen');
    const dashboardContainer = document.getElementById('dashboard-container');
    const loginError = document.getElementById('login-error');
    const logoutBtn = document.getElementById('logout-btn');
    const changeAuthForm = document.getElementById('change-auth-form');

    // Login logic
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value;
            const pass = document.getElementById('password').value;

            if (user === adminUser && pass === adminPass) {
                showToast(`Login successful! Welcome ${adminUser.split(' ')[0]}.`, 'success');
                loginScreen.style.display = 'none';
                dashboardContainer.style.display = 'block';
                loginError.style.display = 'none';
                loginForm.reset();
            } else {
                loginError.style.display = 'block';
                showToast('Invalid username or password', 'error');
            }
        });
    }

    // Change Credentials logic
    if (changeAuthForm) {
        changeAuthForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currUser = document.getElementById('curr-username').value;
            const currPass = document.getElementById('curr-password').value;
            const newUser = document.getElementById('new-username').value;
            const newPass = document.getElementById('new-password').value;

            if (currUser === adminUser && currPass === adminPass) {
                adminUser = newUser;
                adminPass = newPass;
                showToast('Credentials updated successfully!', 'success');
                changeAuthForm.reset();
                setTimeout(() => {
                    const dashboardLink = document.querySelector('[data-page="dashboard"]');
                    if (dashboardLink) dashboardLink.click();
                }, 1500);
            } else {
                showToast('Current credentials verification failed!', 'error');
            }
        });
    }

    // Logout logic
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                showToast('Logging out...', 'info');
                setTimeout(() => {
                    dashboardContainer.style.display = 'none';
                    loginScreen.style.display = 'flex';
                    // Reset to dashboard page
                    const navLinks = document.querySelectorAll('.nav-link');
                    navLinks.forEach(l => l.classList.remove('active'));
                    navLinks[0].classList.add('active');
                    document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active-page'));
                    document.getElementById('dashboard-page').classList.add('active-page');
                }, 1000);
            }
        });
    }
}
