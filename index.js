let houses = JSON.parse(localStorage.getItem('houses')) || [];

function loadDashboard() {
    houses = JSON.parse(localStorage.getItem('houses')) || [];
    const dashboard = document.getElementById('dashboard');
    dashboard.innerHTML = '';

    houses.forEach(h => {
        const card = document.createElement('div');
        card.className = 'card';

        // Calculate total paid
        const totalPaid = h.payments ? h.payments.reduce((sum,p)=>sum+p.amount,0) : 0;

        // Last payment date
        const lastPayment = h.payments && h.payments.length > 0 ? h.payments[h.payments.length-1].date : '-';

        // Overdue if balance > 0 and current date > startDate
        let overdue = false;
        if(h.balance > 0 && h.startDate){
            const today = new Date();
            const start = new Date(h.startDate);
            if(today > start) overdue = true;
        }

        // Card background color
        let bgColor = '#fff'; // default
        if(h.status === 'paid') bgColor = '#d4edda';       // green
        else if(overdue) bgColor = '#f8d7da';             // red
        else if(h.status === 'pending') bgColor = '#fff3cd'; // orange

        // Payment history list
        let paymentsHTML = '<ul>';
        if(h.payments && h.payments.length > 0){
            h.payments.forEach(p => {
                paymentsHTML += `<li>${p.date}: ₹${p.amount}</li>`;
            });
        } else {
            paymentsHTML += '<li>No payments yet</li>';
        }
        paymentsHTML += '</ul>';

        card.innerHTML = `
            <h3>House ${h.houseNo}</h3>
            <p><strong>Tenant:</strong> ${h.tenantName || '-'}</p>
            <p><strong>Phone:</strong> ${h.phone || '-'}</p>
            <p><strong>Rent:</strong> ₹${h.rent || '-'}</p>
            <p><strong>Total Paid:</strong> ₹${totalPaid}</p>
            <p><strong>Balance:</strong> ₹${h.balance}</p>
            <p><strong>Status:</strong> <span style="color:${h.status==='paid'?'green':h.status==='pending'?'orange':'red'}; font-weight:bold;">
                ${h.status || '-'}
            </span></p>
            <p><strong>Last Payment:</strong> ${lastPayment}</p>
            <details>
                <summary>Payment History</summary>
                ${paymentsHTML}
            </details>
        `;
        card.style.background = bgColor;
        card.style.padding = '15px';
        card.style.borderRadius = '10px';
        card.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
        card.style.marginBottom = '15px';
        dashboard.appendChild(card);
    });
}

window.addEventListener('storage', loadDashboard);
loadDashboard();
