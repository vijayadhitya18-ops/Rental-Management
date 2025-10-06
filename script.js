// Initialize 30 houses if not already in localStorage
if (!localStorage.getItem('houses')) {
    let houses = [];
    for (let i = 101; i <= 130; i++) {
        houses.push({
            houseNo: i.toString(),
            tenantName: "",
            phone: "",
            rent: 3500,
            status: "vacant",
            startDate: "",
            endDate: "",
            balance: 0
        });
    }
    localStorage.setItem('houses', JSON.stringify(houses));
}

function loadDashboard() {
    let houses = JSON.parse(localStorage.getItem('houses')) || [];

    let total = houses.length;
    let occupied = houses.filter(h => h.status === "paid" || h.status === "pending").length;
    let vacant = houses.filter(h => h.status === "vacant").length;
    let pending = houses.filter(h => h.balance > 0);

    let totalCollected = houses.reduce((sum, h) => {
        let collected = h.rent - (h.balance || 0);
        return sum + (collected > 0 ? collected : 0);
    }, 0);

    document.getElementById('totalHouses').textContent = total;
    document.getElementById('occupiedHouses').textContent = occupied;
    document.getElementById('vacantHousesCount').textContent = vacant;
    document.getElementById('pendingHousesList').textContent = pending.length > 0
        ? pending.map(h => `${h.houseNo} (₹${h.balance})`).join(', ')
        : "None";
    document.getElementById('totalCollected').textContent = totalCollected;
}

// Load dashboard data when script runs
loadDashboard();
