document.querySelector('.tenant-form').addEventListener('submit', function (e) {
    e.preventDefault();

    let houseNo = this.querySelector('input[placeholder="Enter House Number (101-130)"]').value.trim();
    houseNo = houseNo.toString();
    let tenantName = this.querySelector('input[placeholder="Enter Tenant Name"]').value.trim();
    let phone = this.querySelector('input[placeholder="Enter Phone Number"]').value.trim();
    let rent = parseInt(this.querySelector('input[placeholder="Enter Rent Amount"]').value);
    let status = this.querySelector('select').value;
    let startDate = this.querySelectorAll('input[type="date"]')[0].value;
    let endDate = this.querySelectorAll('input[type="date"]')[1].value;

    let houses = JSON.parse(localStorage.getItem('houses')) || [];
    let house = houses.find(h => h.houseNo === houseNo);

    if (!house) {
        house = {
            houseNo, tenantName, phone, rent, status,
            startDate, endDate,
            balance: status === "paid" ? 0 : rent,
            payments: [],
            rentHistory: [{ month: getCurrentMonth(), amount: rent }]
        };
        houses.push(house);
        alert(`New tenant added. Balance: ₹${house.balance}`);
    } else {
        house.tenantName = tenantName;
        house.phone = phone;
        house.rent = rent;
        house.status = status;
        house.startDate = startDate;
        house.endDate = endDate;
        house.balance = status === "paid" ? 0 : rent;
        if (!house.rentHistory) house.rentHistory = [];
        const currentMonth = getCurrentMonth();
        if (!house.rentHistory.find(r => r.month === currentMonth)) {
            house.rentHistory.push({ month: currentMonth, amount: rent });
        }
        alert(`Tenant updated. Balance: ₹${house.balance}`);
    }

    localStorage.setItem('houses', JSON.stringify(houses));
    this.reset();
    window.dispatchEvent(new Event('storage'));
});

function getCurrentMonth() {
    const date = new Date();
    return date.toLocaleString('default', { month: 'short', year: 'numeric' });
}
