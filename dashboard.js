function loadDashboard(){
    const tenants = JSON.parse(localStorage.getItem("tenants") || "[]");
    const tbody = document.querySelector("#dashboardTable tbody");
    tbody.innerHTML = "";

    let totalRentDue = 0;
    let totalPaid = 0;
    let halfPaidCount = 0;

    tenants.forEach(t => {
        const lastRent = t.rentHistory?.[t.rentHistory.length-1]?.amount || 0;
        const paid = t.paymentHistory?.reduce((sum, p) => sum + p.paid, 0) || 0;
        const balance = lastRent - paid;

        let status = "Unpaid";
        if (paid >= lastRent) {
            status = "Paid";
        } else if (paid > 0 && paid < lastRent) {
            status = "Partial";
            halfPaidCount++;
        }

        totalRentDue += lastRent;
        totalPaid += paid;

        tbody.innerHTML += `
            <tr>
                <td>${t.houseNo}</td>
                <td>${t.name}</td>
                <td>${status}</td>
                <td>₹${balance}</td>
            </tr>
        `;
    });

    // Update summary section
    document.getElementById("totalTenants").textContent = tenants.length;
    document.getElementById("totalRentDue").textContent = totalRentDue;
    document.getElementById("totalPaid").textContent = totalPaid;
    document.getElementById("halfPaidCount").textContent = halfPaidCount;
}

document.addEventListener("DOMContentLoaded", loadDashboard);
