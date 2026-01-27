const invoiceSelect = document.getElementById("invoiceSelect");
const table = document.getElementById("returnsTable");

function loadInvoices() {
    invoiceSelect.innerHTML = "";
    const type = document.getElementById("returnType").value;
    const data = type === "sale" ? getData("sales") : getData("purchases");

    data.forEach(inv => {
        invoiceSelect.innerHTML += `
        <option value="${inv.id}">
            ${inv.id} - ${inv.date} - ${inv.total}
        </option>`;
    });
}

function saveReturn() {
    const ret = {
        id: Date.now(),
        type: returnType.value,
        invoiceId: invoiceSelect.value,
        amount: Number(amount.value),
        reason: reason.value,
        date: new Date().toLocaleDateString()
    };

    if (!ret.amount) {
        alert("أدخل قيمة المرتجع");
        return;
    }

    const returns = getData("returns");
    returns.push(ret);
    saveData("returns", returns);

    loadReturns();
    alert("تم تسجيل المرتجع ✔️");
}

function loadReturns() {
    table.innerHTML = "";
    getData("returns").forEach((r, i) => {
        table.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${r.type === "sale" ? "مبيعات" : "مشتريات"}</td>
            <td>${r.invoiceId}</td>
            <td>${r.amount}</td>
            <td>${r.date}</td>
        </tr>`;
    });
}

loadInvoices();
loadReturns();
