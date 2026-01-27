const supTable = document.getElementById("suppliersTable");

function loadSuppliers() {
    supTable.innerHTML = "";
    getData("suppliers").forEach((s, i) => {
        supTable.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${s.name}</td>
            <td>${s.phone}</td>
            <td>${s.type}</td>
            <td><button onclick="deleteSupplier(${i})">✖</button></td>
        </tr>`;
    });
}

function addSupplier() {
    const name = supName.value.trim();
    const phone = supPhone.value.trim();

    if (!name || !phone) {
        alert("الاسم ورقم الهاتف مطلوبان");
        return;
    }

    const suppliers = getData("suppliers");
    suppliers.push({
        id: Date.now(),
        name,
        phone,
        type: supType.value
    });

    saveData("suppliers", suppliers);

    supName.value = "";
    supPhone.value = "";

    loadSuppliers();
}

function deleteSupplier(index) {
    const suppliers = getData("suppliers");
    suppliers.splice(index, 1);
    saveData("suppliers", suppliers);
    loadSuppliers();
}

loadSuppliers();
