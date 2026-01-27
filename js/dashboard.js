function sumTotals(key) {
    return getData(key).reduce((t, x) => t + Number(x.total || 0), 0);
}

const salesTotal = sumTotals("sales");
const purchasesTotal = sumTotals("purchases");

const salesReturns = getData("returns")
    .filter(r => r.type === "sale")
    .reduce((t, r) => t + r.amount, 0);

const purchaseReturns = getData("returns")
    .filter(r => r.type === "purchase")
    .reduce((t, r) => t + r.amount, 0);

document.getElementById("salesTotal").innerText =
    (salesTotal - salesReturns).toFixed(2);

document.getElementById("purchasesTotal").innerText =
    (purchasesTotal - purchaseReturns).toFixed(2);

document.getElementById("netProfit").innerText =
    (salesTotal - purchasesTotal - salesReturns + purchaseReturns).toFixed(2);

document.getElementById("customersCount").innerText =
    getData("customers").length;

document.getElementById("suppliersCount").innerText =
    getData("suppliers").length;

// آخر 5 فواتير
const lastSales = getData("sales").slice(-5).reverse();
const table = document.getElementById("lastSales");

lastSales.forEach(s => {
    table.innerHTML += `
        <tr>
            <td>${s.date}</td>
            <td>${s.id}</td>
            <td>${s.total}</td>
        </tr>
    `;
});
