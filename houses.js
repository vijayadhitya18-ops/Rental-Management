function renderHousesTable() {
    const houses = JSON.parse(localStorage.getItem('houses')) || [];
    const container = document.getElementById('housesTable');

    let html = `<table>
        <thead>
            <tr>
                <th>House No</th>
                <th>Tenant Name</th>
                <th>Phone</th>
                <th>Rent</th>
                <th>Balance</th>
                <th>Status</th>
            </tr>
        </thead><tbody>`;

    houses.forEach(h => {
        html += `<tr>
            <td>${h.houseNo}</td>
            <td>${h.tenantName || '-'}</td>
            <td>${h.phone || '-'}</td>
            <td>₹${h.rent || '-'}</td>
            <td>₹${h.balance || 0}</td>
            <td>${h.status || 'vacant'}</td>
        </tr>`;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

window.addEventListener('storage', renderHousesTable);
renderHousesTable();
