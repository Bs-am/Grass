const table = document.getElementById("unitsTable");

function loadUnits() {
    table.innerHTML = "";
    getData("units").forEach((u, i) => {
        table.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${u}</td>
            <td><button onclick="deleteUnit(${i})">✖</button></td>
        </tr>`;
    });
}

function addUnit() {
    const name = document.getElementById("unitName").value.trim();
    if (!name) return alert("أدخل اسم الوحدة");

    const units = getData("units");
    units.push(name);
    saveData("units", units);

    document.getElementById("unitName").value = "";
    loadUnits();
}

function deleteUnit(index) {
    const units = getData("units");
    units.splice(index, 1);
    saveData("units", units);
    loadUnits();
}

loadUnits();
