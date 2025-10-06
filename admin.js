// ======= Admin JS =======
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "1234";
let tenants = JSON.parse(localStorage.getItem("houses")) || [];

// Login
document.getElementById("loginBtn").addEventListener("click", () => {
    const user = document.getElementById("adminUsername").value.trim();
    const pass = document.getElementById("adminPassword").value.trim();
    if(user === ADMIN_USERNAME && pass === ADMIN_PASSWORD){
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        loadTenants();
    } else alert("Invalid credentials!");
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => location.reload());

// Load tenants
function loadTenants(){
    tenants = JSON.parse(localStorage.getItem("houses")) || [];
    renderTenantTable();
}

// Add tenant
document.getElementById("addTenantBtn").addEventListener("click", () => {
    const houseNo = document.getElementById("houseNo").value.trim();
    const name = document.getElementById("tenantName").value.trim();
    const phone = document.getElementById("tenantPhone").value.trim();
    const rent = 3500;
    if(!houseNo || !name || !phone) return alert("Fill all fields!");
    if(tenants.find(t => t.houseNo === houseNo)) return alert("Tenant exists!");
    tenants.push({
        houseNo, tenantName:name, phone, rent, balance:rent, status:"unpaid",
        payments: [], rentHistory:[{month:getCurrentMonth(),amount:rent}]
    });
    localStorage.setItem("houses", JSON.stringify(tenants));
    renderTenantTable();
    document.getElementById("houseNo").value="";
    document.getElementById("tenantName").value="";
    document.getElementById("tenantPhone").value="";
});

// Render tenants
function renderTenantTable(){
    const tbody = document.querySelector("#tenantTable tbody");
    tbody.innerHTML="";
    tenants.forEach(t=>{
        const tr=document.createElement("tr");
        tr.innerHTML=`
        <td>${t.houseNo}</td>
        <td>${t.tenantName}</td>
        <td>${t.phone}</td>
        <td>₹${t.rent}</td>
        <td>₹${t.balance}</td>
        <td>${t.status}</td>
        <td>
            <button class="payment-btn">Add Payment</button>
            <button class="pdf-btn">PDF</button>
            <button class="delete-btn">Delete</button>
        </td>`;
        tr.querySelector(".payment-btn").addEventListener("click",()=>addPayment(t.houseNo));
        tr.querySelector(".pdf-btn").addEventListener("click",()=>generatePDF(t.houseNo));
        tr.querySelector(".delete-btn").addEventListener("click",()=>deleteTenant(t.houseNo));
        tbody.appendChild(tr);
    });
}

// Add Payment
function addPayment(houseNo){
    const t = tenants.find(x=>x.houseNo===houseNo);
    if(!t) return alert("Tenant not found");
    const amount=parseFloat(prompt(`Enter payment (Balance: ₹${t.balance})`));
    if(isNaN(amount)||amount<=0) return alert("Invalid!");
    t.payments.push({date:new Date().toLocaleString(),amount});
    t.balance-=amount;
    if(t.balance<=0){ t.balance=0; t.status="paid"; }
    else if(amount<t.rent) t.status="partial";
    else t.status="pending";
    localStorage.setItem("houses", JSON.stringify(tenants));
    renderTenantTable();
}

// Delete Tenant
function deleteTenant(houseNo){
    if(confirm("Are you sure?")){
        tenants=tenants.filter(t=>t.houseNo!==houseNo);
        localStorage.setItem("houses", JSON.stringify(tenants));
        renderTenantTable();
    }
}

// PDF generation with table receipt
function generatePDF(houseNo){
    const t = tenants.find(x => x.houseNo === houseNo);
    if(!t) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const dateTime = new Date().toLocaleString();

    // Title
    doc.setFontSize(18);
    doc.text("Tenant Payment Receipt", 105, 15, { align: "center" });

    // Date & Time
    doc.setFontSize(12);
    doc.text(`Date & Time: ${dateTime}`, 20, 25);

    // Tenant Details Table
    const tenantData = [
        ["House No", t.houseNo],
        ["Tenant Name", t.tenantName],
        ["Phone", t.phone],
        ["Monthly Rent", `₹${t.rent}`],
        ["Balance", `₹${t.balance}`],
        ["Status", t.status]
    ];

    let startY = 35;
    tenantData.forEach(([label, value], i) => {
        doc.setFont(undefined, 'bold');
        doc.text(`${label}:`, 20, startY + i*8);
        doc.setFont(undefined, 'normal');
        doc.text(`${value}`, 60, startY + i*8);
    });

    // Payments Table
    if(t.payments.length){
        const tableStartY = startY + tenantData.length*8 + 10;

        // Table Headers
        const headers = [["No", "Date", "Amount (₹)"]];
        const rows = t.payments.map((p,i)=>[i+1, p.date, `₹${p.amount}`]);

        if(doc.autoTable){ // if jsPDF AutoTable is included
            doc.autoTable({
                startY: tableStartY,
                head: headers,
                body: rows,
                theme: 'grid',
                headStyles: { fillColor: [41, 128, 185], textColor: 255 },
                styles: { cellPadding: 3, fontSize: 11 }
            });
        } else {
            // fallback without autoTable
            doc.setFont(undefined, 'bold');
            doc.text("Payments History:", 20, tableStartY);
            doc.setFont(undefined, 'normal');
            const tableY = tableStartY + 8;
            doc.text("No", 20, tableY);
            doc.text("Date", 30, tableY);
            doc.text("Amount (₹)", 120, tableY);
            t.payments.forEach((p,i)=>{
                const y = tableY + (i+1)*8;
                doc.text(`${i+1}`, 20, y);
                doc.text(`${p.date}`, 30, y);
                doc.text(`${p.amount}`, 120, y);
            });
        }
    }

    doc.save(`Tenant_${t.houseNo}.pdf`);
}

// Helper
function getCurrentMonth(){
    const date=new Date();
    return date.toLocaleString('default',{month:'short',year:'numeric'});
}
