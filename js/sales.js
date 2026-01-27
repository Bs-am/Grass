const itemsBody = document.getElementById("itemsBody");

function loadCustomers() {
    const select = document.getElementById("customerSelect");
    getData("customers").forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
}

function addRow() {
    const items = getData("items");

    let row = document.createElement("tr");
    let itemOptions = items.map(i =>
        `<option value="${i.name}" data-price="${i.price}" data-unit="${i.unit}">
            ${i.name}
        </option>`).join("");

    row.innerHTML = `
        <td>
            <select onchange="updateRow(this)">
                <option value="">اختر</option>
                ${itemOptions}
            </select>
        </td>
        <td class="unit">-</td>
        <td><input type="number" value="1" onchange="calc()"></td>
        <td class="price">0</td>
        <td class="total">0</td>
        <td><button onclick="this.closest('tr').remove(); calc()">✖</button></td>
    `;

    itemsBody.appendChild(row);
}

function updateRow(select) {
    let option = select.selectedOptions[0];
    let row = select.closest("tr");

    row.querySelector(".unit").innerText = option.dataset.unit;
    row.querySelector(".price").innerText = option.dataset.price;
    calc();
}

function calc() {
    let sub = 0;
    itemsBody.querySelectorAll("tr").forEach(r => {
        let qty = r.querySelector("input").value;
        let price = r.querySelector(".price").innerText;
        let total = qty * price;
        r.querySelector(".total").innerText = total.toFixed(2);
        sub += total;
    });

    let discount = Number(document.getElementById("discount").value);
    sub -= discount;

    let vat = sub * 0.15;
    document.getElementById("subTotal").innerText = sub.toFixed(2);
    document.getElementById("vat").innerText = vat.toFixed(2);
    document.getElementById("total").innerText = (sub + vat).toFixed(2);
}

function saveSale() {
    let sale = {
        id: Date.now(),
        customer: customerSelect.value,
        date: new Date().toLocaleDateString(),
        total: document.getElementById("total").innerText
    };

    let sales = getData("sales");
    sales.push(sale);
    saveData("sales", sales);

    generateQR(sale);
    alert("تم حفظ الفاتورة ✔️");
}

loadCustomers();
addRow();
