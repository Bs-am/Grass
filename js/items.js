const itemsTable = document.getElementById("itemsTable");
const unitSelect = document.getElementById("itemUnit");

function loadUnitsToSelect() {
    unitSelect.innerHTML = "";
    getData("units").forEach(u => {
        unitSelect.innerHTML += `<option value="${u}">${u}</option>`;
    });
}

function loadItems() {
    itemsTable.innerHTML = "";
    getData("items").forEach((item, i) => {
        itemsTable.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${item.name}</td>
            <td>${item.unit}</td>
            <td>${item.price}</td>
        </tr>`;
    });
}

function addItem() {
    const name = itemName.value.trim();
    const price = itemPrice.value;
    const unit = itemUnit.value;

    if (!name || !price) return alert("أدخل جميع البيانات");

    const items = getData("items");
    items.push({ name, price, unit });
    saveData("items", items);

    itemName.value = "";
    itemPrice.value = "";
    loadItems();
}

loadUnitsToSelect();
loadItems();
