// Navigation and View Switching Logic
export function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.id === 'logout-btn') return;
            e.preventDefault();
            
            const pageId = link.getAttribute('data-page');
            if (!pageId) return;

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Switch views
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active-page');
            });

            const activePage = document.getElementById(`${pageId}-page`);
            if (activePage) {
                activePage.classList.add('active-page');
            }
        });
    });
}
