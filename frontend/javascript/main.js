import { initAuth } from './auth.js';
import { initNavigation } from './navigation.js';
import { initBookings } from './booking.js';

document.addEventListener('DOMContentLoaded', () => {
    // Helper function for feedback
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = 'glass animate-fade';
        toast.style.position = 'fixed';
        toast.style.bottom = '30px';
        toast.style.right = '30px';
        toast.style.padding = '15px 25px';
        toast.style.zIndex = '3000';
        toast.style.borderLeft = `4px solid ${type === 'error' ? 'var(--accent-color)' : 'var(--secondary-color)'}`;
        toast.style.display = 'flex';
        toast.style.alignItems = 'center';
        toast.style.gap = '10px';
        toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        
        const icon = type === 'error' ? 'fa-exclamation-triangle' : 'fa-check-circle';
        const iconColor = type === 'error' ? 'var(--accent-color)' : 'var(--secondary-color)';
        
        toast.innerHTML = `<i class="fas ${icon}" style="color: ${iconColor};"></i> <span>${message}</span>`;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            toast.style.transition = 'all 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // Initialize modules
    initNavigation();
    initAuth(showToast);
    initBookings(showToast);

    // Staff Form Quick Logic
    const staffForm = document.getElementById('staff-form');
    if (staffForm) {
        staffForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const staffName = staffForm.querySelector('input').value;
            showToast(`Staff member "${staffName}" added successfully!`);
            staffForm.reset();
        });
    }
});
