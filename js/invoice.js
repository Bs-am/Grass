// ================== سجل الفواتير ==================
let invoiceHistory = JSON.parse(localStorage.getItem('ghiras_history')) || [];

// ================== تبديل التبويبات ==================
function showTab(id) {
    document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if (id === 'reports-section') renderHistory();
}

// ================== التحقق من المدخلات ==================
function validateName(input) {
    input.value = input.value.replace(/[0-9]/g, '');
}
function validateNumber(input) {
    input.value = input.value.replace(/[^0-9]/g, '');
}

// ================== تحديث الفاتورة مباشرة ==================
function updateLive() {
    const name = custNameInput.value;
    const vatNum = custVatInput.value;
    const item = itemInput.value;
    const price = parseFloat(priceInput.value) || 0;
    const qty = parseFloat(qtyInput.value) || 0;
    const disc = parseFloat(discInput.value) || 0;
    const unit = unitInput.value; // ← الوحدة الآن معرفة قبل الاستخدام

    const subtotal = price * qty;
    const taxable = subtotal - disc;
    const vat = taxable * 0.15;
    const total = taxable + vat;

    outCustName.innerText = "الأسم: " + (name || "....................");
    outCustVat.innerText = "رقم التسجيل الضريبي: " + (vatNum || "....................");
    outItem.innerText = item || "---";
    outUnit.innerText = unit; // ← عرض الوحدة
    outQty.innerText = qty;
    outPrice.innerText = price.toFixed(2);
    outDisc.innerText = disc.toFixed(2);
    outSub.innerText = subtotal.toFixed(2);
    resTaxable.innerText = taxable.toFixed(2);
    resVat.innerText = vat.toFixed(2);
    resTotal.innerText = total.toFixed(2);

    qrcode.innerHTML = "";
    new QRCode(qrcode, {
        text: `Seller: غراس العربية\nVAT: 300816958300003\nTotal: ${total}\nVAT: ${vat}`,
        width: 90,
        height: 90
    });
}

// ================== حفظ الفاتورة في السجل ==================
function saveInvoiceToHistory() {
    const invoice = {
        id: Date.now(),
        date: new Date().toLocaleString('ar-SA'),
        customer: custNameInput.value || "عميل نقدي",
        vatNumber: custVatInput.value || "",
        item: itemInput.value,
        unit: unitInput.value,   // حفظ الوحدة
        price: priceInput.value,
        qty: qtyInput.value,
        discount: discInput.value,
        subtotal: outSub.innerText,
        vat: resVat.innerText,
        total: resTotal.innerText
    };

    invoiceHistory.push(invoice);
    localStorage.setItem('ghiras_history', JSON.stringify(invoiceHistory));
    alert("تم حفظ الفاتورة في السجل");
}

// ================== عرض سجل الفواتير ==================
function renderHistory() {
    const container = historyTable;

    if (invoiceHistory.length === 0) {
        container.innerHTML = "<p>لا يوجد فواتير محفوظة بعد.</p>";
        return;
    }

    let html = `
    <table class="inv-table">
        <thead>
            <tr>
                <th>التاريخ</th>
                <th>العميل</th>
                <th>المبلغ</th>
                <th>إجراء</th>
            </tr>
        </thead>
        <tbody>
    `;

    invoiceHistory.forEach((inv, index) => {
        html += `
        <tr>
            <td>${inv.date}</td>
            <td>${inv.customer}</td>
            <td>${inv.total} ر.س</td>
            <td>
                <button onclick="viewInvoice(${index})">👁️ عرض</button>
                <button onclick="deleteInvoice(${index})" style="color:red">🗑️</button>
            </td>
        </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

function deleteInvoice(index) {
    if (confirm("حذف الفاتورة؟")) {
        invoiceHistory.splice(index, 1);
        localStorage.setItem('ghiras_history', JSON.stringify(invoiceHistory));
        renderHistory();
    }
}

// ================== عرض فاتورة من السجل ==================
function viewInvoice(index) {
    const inv = invoiceHistory[index];

    custNameInput.value = inv.customer;
    custVatInput.value = inv.vatNumber;
    itemInput.value = inv.item;
    unitInput.value = inv.unit || "متر"; // استرجاع الوحدة
    priceInput.value = inv.price;
    qtyInput.value = inv.qty;
    discInput.value = inv.discount;

    showTab('invoice-section');
    updateLive();
}

// ================== العملاء ==================
let clients = JSON.parse(localStorage.getItem("clients")) || [];

function addClient() {
    const name = clientName.value.trim();
    const phone = clientPhone.value.trim();
    const vat = clientVat.value.trim();

    if (!name || !phone) {
        alert("الاسم ورقم الهاتف مطلوبين");
        return;
    }

    clients.push({ name, phone, vat });
    localStorage.setItem("clients", JSON.stringify(clients));

    clientName.value = "";
    clientPhone.value = "";
    clientVat.value = "";
    renderClients();
}

function renderClients() {
    const search = clientSearch.value.toLowerCase();
    clientsTable.innerHTML = "";

    clients.filter(c => c.name.toLowerCase().includes(search))
        .forEach((c, i) => {
            clientsTable.innerHTML += `
            <tr>
                <td>${c.name}</td>
                <td>${c.phone}</td>
                <td>${c.vat || "-"}</td>
                <td>
                    <button onclick="useClient(${i})">📄 استخدام</button>
                    <button onclick="deleteClient(${i})">🗑️</button>
                </td>
            </tr>`;
        });
}

function deleteClient(index) {
    if (confirm("هل تريد الحذف؟")) {
        clients.splice(index, 1);
        localStorage.setItem("clients", JSON.stringify(clients));
        renderClients();
    }
}

function useClient(index) {
    const c = clients[index];
    custNameInput.value = c.name;
    custVatInput.value = c.vat || "";
    showTab('invoice-section');
    updateLive();
}

// ================== الموردين ==================
let suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];

function validateSupplierName(i) {
    i.value = i.value.replace(/[^ء-يa-zA-Z\s]/g, '');
}
function validateSupplierPhone(i) {
    i.value = i.value.replace(/[^0-9]/g, '');
}
function validateSupplierId(i) {
    i.value = i.value.replace(/[^a-zA-Z0-9]/g, '');
}

function addSupplier() {
    const name = supplierName.value.trim();
    const phone = supplierPhone.value.trim();
    const id = supplierId.value.trim();

    if (!name || !phone || !id) {
        alert("جميع الحقول مطلوبة");
        return;
    }

    suppliers.push({ name, phone, id });
    localStorage.setItem("suppliers", JSON.stringify(suppliers));

    supplierName.value = "";
    supplierPhone.value = "";
    supplierId.value = "";
    renderSuppliers();
}

function renderSuppliers() {
    suppliersTable.innerHTML = "";
    suppliers.forEach((s, i) => {
        suppliersTable.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.phone}</td>
            <td>${s.id}</td>
            <td><button onclick="deleteSupplier(${i})">🗑️</button></td>
        </tr>`;
    });
}

function deleteSupplier(index) {
    if (confirm("هل تريد حذف المورد؟")) {
        suppliers.splice(index, 1);
        localStorage.setItem("suppliers", JSON.stringify(suppliers));
        renderSuppliers();
    }
}

// ================== تشغيل عند التحميل ==================
window.onload = () => {
    updateLive();
    renderClients();
    renderSuppliers();
};













window.addEventListener("load", () => {
    const data = localStorage.getItem("fromQuotation");
    if (!data) return;

    const quote = JSON.parse(data);

    // اسم العميل
    if (quote.custName) {
        document.getElementById("custNameInput").value = quote.custName;
        document.getElementById("outCustName").innerText = "الاسم: " + quote.custName;
    }

    // أول صنف (النظام عندك حالياً صنف واحد)
    if (quote.items.length > 0) {
        const item = quote.items[0];

        document.getElementById("itemInput").value = item.itemName;
        document.getElementById("unitInput").value = item.unit;
        document.getElementById("priceInput").value = item.price;
        document.getElementById("qtyInput").value = item.qty;

        document.getElementById("outItem").innerText = item.itemName;
        document.getElementById("outUnit").innerText = item.unit;
        document.getElementById("outQty").innerText = item.qty;
        document.getElementById("outPrice").innerText = item.price.toFixed(2);
        document.getElementById("outSub").innerText = (item.price * item.qty).toFixed(2);
    }

    // الإجماليات
    document.getElementById("resTaxable").innerText = quote.subTotal;
    document.getElementById("resVat").innerText = quote.tax;
    document.getElementById("resTotal").innerText = quote.total;

    // تحديث العرض الحي
    if (typeof updateLive === "function") updateLive();
});
