// Booking and Data Entry Management
export function initBookings(showToast) {
    let bookings = [];

    const tableBody = document.querySelector('tbody');
    const bookingForm = document.getElementById('booking-form');
    const searchInput = document.querySelector('.search-bar input');
    const viewAllBtn = document.getElementById('view-all-bookings');

    const VALID_ROUTES = [
        ['Karachi', 'Lahore'], ['Lahore', 'Karachi'],
        ['Multan', 'Islamabad'], ['Islamabad', 'Multan']
    ];

    function isValidRoute(from, to) {
        return VALID_ROUTES.some(route => route[0] === from && route[1] === to);
    }

    function updateStats() {
        const totalRevenueEl = document.getElementById('total-revenue');
        const activeEntriesEl = document.getElementById('active-entries');
        const fleetStatusEl = document.getElementById('fleet-status');

        if (!totalRevenueEl || !activeEntriesEl || !fleetStatusEl) return;

        const totalRevenue = bookings.reduce((sum, entry) => sum + entry.amount, 0);
        totalRevenueEl.innerText = `Rs. ${totalRevenue.toLocaleString()}`;
        activeEntriesEl.innerText = bookings.length;
        const uniqueBuses = new Set(bookings.map(b => b.busInfo)).size;
        fleetStatusEl.innerText = `${uniqueBuses}/50`;
    }

    function renderBookings(filter = '') {
        if (!tableBody) return;
        tableBody.innerHTML = '';
        
        const filtered = bookings.filter(b => 
            b.passenger.toLowerCase().includes(filter.toLowerCase()) || 
            b.route.toLowerCase().includes(filter.toLowerCase()) ||
            b.busInfo.toLowerCase().includes(filter.toLowerCase())
        );

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 60px; color: var(--text-muted);">No records found.</td></tr>`;
            return;
        }

        filtered.forEach((b) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div style="font-weight: 600;">${b.passenger}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">ID: ${b.id}</div>
                </td>
                <td>${b.route}</td>
                <td>
                    <div style="font-weight: 500;">${b.busInfo}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">Dir: ${b.driverInfo}</div>
                </td>
                <td>${b.departure} - ${b.arrival}</td>
                <td>${b.date}</td>
                <td><button class="delete-btn" data-id="${b.id}"><i class="fas fa-trash"></i></button></td>
            `;
            tableBody.appendChild(tr);
        });

        // Delete listeners
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                if (confirm(`Delete entry ${id}?`)) {
                    bookings = bookings.filter(b => b.id !== id);
                    renderBookings(searchInput ? searchInput.value : '');
                    updateStats();
                    showToast(`Entry ${id} removed`, 'error');
                }
            });
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const from = document.getElementById('from-city').value;
            const to = document.getElementById('to-city').value;
            
            if (!isValidRoute(from, to)) {
                showToast(`Invalid route! Only Karachi-Lahore and Multan-Islamabad allowed.`, 'error');
                return;
            }

            const newEntry = {
                id: `REC-${Date.now().toString().slice(-4)}`,
                passenger: document.getElementById('passenger-name').value,
                route: `${from} → ${to}`,
                busInfo: document.getElementById('bus-info').value,
                driverInfo: document.getElementById('driver-info').value,
                departure: document.getElementById('departure-time').value,
                arrival: document.getElementById('arrival-time').value,
                amount: parseFloat(document.getElementById('ticket-amount').value) || 0,
                date: document.getElementById('travel-date').value
            };

            bookings.unshift(newEntry);
            renderBookings();
            updateStats();
            bookingForm.reset();
            showToast('Manual entry saved successfully!');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => renderBookings(e.target.value));
    }

    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            renderBookings();
        });
    }

    updateStats();
    renderBookings();
}
