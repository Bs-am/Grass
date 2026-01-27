const nameSelect = document.getElementById("nameSelect");
const table = document.getElementById("reportTable");
const finalBalance = document.getElementById("finalBalance");

function loadNames() {
    nameSelect.innerHTML = "";
    const type = document.getElementById("type").value;

    const data = type === "customer"
        ? getData("customers")
        : getData("suppliers");

    data.forEach(d => {
        nameSelect.innerHTML += `<option value="${d.id}">${d.name}</option>`;
    });
}

function generateReport() {
    table.innerHTML = "";
    let balance = 0;

    const type = document.getElementById("type").value;
    const id = nameSelect.value;

    if (type === "customer") {
        // مبيعات
        getData("sales")
            .filter(s => s.customer === id)
            .forEach(s => {
                balance += Number(s.total);
                addRow(s.date, "فاتورة بيع", s.total, 0, balance);
            });

        // مرتجعات مبيعات
        getData("returns")
            .filter(r => r.type === "sale")
            .forEach(r => {
                balance -= r.amount;
                addRow(r.date, "مرتجع مبيعات", 0, r.amount, balance);
            });
    }

    if (type === "supplier") {
        // مشتريات
        getData("purchases")
            .filter(p => p.supplier === id)
            .forEach(p => {
                balance += Number(p.total);
                addRow(p.date, "فاتورة مشتريات", p.total, 0, balance);
            });

        // مرتجعات مشتريات
        getData("returns")
            .filter(r => r.type === "purchase")
            .forEach(r => {
                balance -= r.amount;
                addRow(r.date, "مرتجع مشتريات", 0, r.amount, balance);
            });
    }

    finalBalance.innerText = balance.toFixed(2);
}

function addRow(date, desc, debit, credit, balance) {
    table.innerHTML += `
    <tr>
        <td>${date}</td>
        <td>${desc}</td>
        <td>${debit || "-"}</td>
        <td>${credit || "-"}</td>
        <td>${balance.toFixed(2)}</td>
    </tr>`;
}

loadNames();
