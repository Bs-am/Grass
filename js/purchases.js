const itemsBody = document.getElementById("itemsBody");

function loadSuppliers() {
    const select = document.getElementById("supplierSelect");
    getData("suppliers").forEach(s => {
        select.innerHTML += `<option value="${s.id}">${s.name}</option>`;
    });
}

function addRow() {
    const items = getData("items");

    let row = document.createElement("tr");
    let options = items.map(i =>
        `<option value="${i.name}" data-unit="${i.unit}">
            ${i.name}
        </option>`).join("");

    row.innerHTML = `
        <td>
            <select onchange="updateRow(this)">
                <option value="">اختر</option>
                ${options}
            </select>
        </td>
        <td class="unit">-</td>
        <td><input type="number" value="1" onchange="calc()"></td>
        <td><input type="number" value="0" onchange="calc()"></td>
        <td class="total">0</td>
        <td><button onclick="this.closest('tr').remove(); calc()">✖</button></td>
    `;

    itemsBody.appendChild(row);
}

function updateRow(select) {
    let unit = select.selectedOptions[0].dataset.unit;
    select.closest("tr").querySelector(".unit").innerText = unit;
}

function calc() {
    let sub = 0;

    itemsBody.querySelectorAll("tr").forEach(r => {
        let qty = r.querySelectorAll("input")[0].value;
        let cost = r.querySelectorAll("input")[1].value;
        let total = qty * cost;
        r.querySelector(".total").innerText = total.toFixed(2);
        sub += total;
    });

    let vat = sub * 0.15;
    document.getElementById("subTotal").innerText = sub.toFixed(2);
    document.getElementById("vat").innerText = vat.toFixed(2);
    document.getElementById("total").innerText = (sub + vat).toFixed(2);
}

function savePurchase() {
    let purchase = {
        id: Date.now(),
        supplier: supplierSelect.value,
        supplierInvoice: supplierInvoice.value,
        date: new Date().toLocaleDateString(),
        total: document.getElementById("total").innerText
    };

    let purchases = getData("purchases");
    purchases.push(purchase);
    saveData("purchases", purchases);

    alert("تم حفظ فاتورة الشراء ✔️");
}

loadSuppliers();
addRow();
