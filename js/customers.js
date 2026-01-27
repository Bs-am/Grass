let customers = JSON.parse(localStorage.getItem("customers")) || [];

function addCustomer() {
    const name = custName.value.trim();
    const phone = custPhone.value.trim();
    const address = custAddress.value.trim();

    if (!name || !phone) {
        alert("اسم العميل ورقم الهاتف مطلوبين");
        return;
    }

    customers.push({ name, phone, address });
    localStorage.setItem("customers", JSON.stringify(customers));

    custName.value = "";
    custPhone.value = "";
    custAddress.value = "";

    renderCustomers();
}

function renderCustomers() {
    const search = customerSearch.value.toLowerCase();
    customersTable.innerHTML = "";

    customers
        .filter(c =>
            c.name.toLowerCase().includes(search) ||
            c.phone.includes(search)
        )
        .forEach((c, i) => {
            customersTable.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${c.name}</td>
                <td>${c.phone}</td>
                <td>${c.address || "-"}</td>
                <td>
                    <button onclick="deleteCustomer(${i})">🗑️</button>
                </td>
            </tr>
            `;
        });
}

function deleteCustomer(index) {
    if (confirm("هل تريد حذف العميل؟")) {
        customers.splice(index, 1);
        localStorage.setItem("customers", JSON.stringify(customers));
        renderCustomers();
    }
}

window.onload = renderCustomers;
