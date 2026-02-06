// التاريخ الحالي
const qDate = document.getElementById("qDate");
qDate.innerText = new Date().toLocaleDateString('ar-SA');

let items = [];
let images = [];

// --- إضافة صنف ---
function addItem() {
    const itemName = inItem.value.trim();
    const unit = inUnit.value;
    const qty = +inQty.value || 0;
    const price = +inPrice.value || 0;

    if (!itemName || qty <= 0 || price <= 0) {
        alert("يرجى إدخال بيانات الصنف بشكل صحيح");
        return;
    }

    items.push({ itemName, unit, qty, price });

    inItem.value = "";
    inQty.value = "";
    inPrice.value = "";

    updateQuote();
    saveQuotation(); // حفظ مباشرة بعد إضافة الصنف
}

// --- إضافة الصور ---
inImages.addEventListener("change", addImages);
function addImages() {
    const files = inImages.files;
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = e => {
            images.push({ src: e.target.result, note: "" });
            renderImages();
            saveQuotation(); // حفظ الصور فورًا
        };
        reader.readAsDataURL(file);
    }
    inImages.value = "";
}

// --- عرض الصور ---
function renderImages() {
    const container = document.getElementById("outImages");
    container.innerHTML = "";
    images.forEach((img, index) => {
        const div = document.createElement("div");
        div.className = "image-box";
        div.innerHTML = `
            <img src="${img.src}">
            <textarea placeholder="ملاحظة على الصورة"
                oninput="images[${index}].note=this.value; saveQuotation()">${img.note}</textarea>
            <p>${img.note || ""}</p>
        `;
        container.appendChild(div);
    });
}

// --- تحديث العرض ---
function updateQuote() {
    outCustName.innerText = inCustName.value || "—";
    outCustAddress.innerText = inCustAddress.value || "—";
    outCustPhone.innerText = inCustPhone.value || "—";
    qNumber.innerText = inQuoteNum.value;

    const tbody = document.querySelector(".quote-table tbody");
    tbody.innerHTML = "";

    let totalSub = 0;

    if (items.length === 0) {
        tbody.innerHTML = `<tr>
            <td>—</td><td>—</td><td>0</td><td>0.00</td><td>0.00</td>
        </tr>`;
    } else {
        items.forEach(i => {
            const sub = i.qty * i.price;
            totalSub += sub;
            tbody.innerHTML += `<tr>
                <td>${i.itemName}</td>
                <td>${i.unit}</td>
                <td>${i.qty}</td>
                <td>${i.price.toFixed(2)}</td>
                <td>${sub.toFixed(2)}</td>
            </tr>`;
        });
    }

    const tax = totalSub * 0.15;
    resSub.innerText = totalSub.toFixed(2);
    resTax.innerText = tax.toFixed(2);
    resTotal.innerText = (totalSub + tax).toFixed(2);

    outNotes.innerText = inNotes.value || "—";
    renderImages();
}

// --- حفظ عرض السعر + تحديث آخر رقم ---
function saveQuotation() {
    const quoteNum = inQuoteNum.value;

    const quotation = {
        customer: {
            name: inCustName.value,
            address: inCustAddress.value,
            phone: inCustPhone.value
        },
        items: items,
        images: images,
        notes: inNotes.value,
        date: qDate.innerText
    };

    let allQuotes = JSON.parse(localStorage.getItem("quotations")) || {};
    allQuotes[quoteNum] = quotation;
    localStorage.setItem("quotations", JSON.stringify(allQuotes));

    // تحديث آخر رقم عرض
    localStorage.setItem("lastQuoteNum", quoteNum);

    refreshQuoteList();
}

// --- توليد رقم عرض تلقائي ---
function initQuoteNumber() {
    let lastNum = parseInt(localStorage.getItem("lastQuoteNum")) || 0;
    let newNum = lastNum + 1;
    inQuoteNum.value = newNum;
    qNumber.innerText = newNum;
}

// --- قائمة العروض ---
function refreshQuoteList() {
    const allQuotes = JSON.parse(localStorage.getItem("quotations")) || {};
    const select = document.getElementById("quoteList");
    select.innerHTML = '<option value="">اختر عرض سعر</option>';

    for (let num in allQuotes) {
        const date = allQuotes[num].date || '';
        const option = document.createElement("option");
        option.value = num;
        option.text = `رقم ${num} - تاريخ ${date}`;
        select.appendChild(option);
    }
}

// --- تحميل عرض من القائمة ---
function loadQuotationFromSelect() {
    const num = document.getElementById("quoteList").value;
    if (!num) return;
    inQuoteNum.value = num;
    loadQuotation();
}

// --- تحميل عرض سعر معين ---
function loadQuotation() {
    const quoteNum = inQuoteNum.value;
    const allQuotes = JSON.parse(localStorage.getItem("quotations")) || {};

    if (!allQuotes[quoteNum]) {
        alert("عرض السعر غير موجود");
        return;
    }

    const q = allQuotes[quoteNum];

    inCustName.value = q.customer.name;
    inCustAddress.value = q.customer.address;
    inCustPhone.value = q.customer.phone;

    items = q.items || [];
    images = q.images || [];
    inNotes.value = q.notes || "";

    qDate.innerText = q.date;

    updateQuote();
}

// --- إنشاء عرض جديد ---
function newQuotation() {
    inCustName.value = "";
    inCustAddress.value = "";
    inCustPhone.value = "";
    inNotes.value = "";
    items = [];
    images = [];

    renderImages();
    updateQuote();

    // رقم عرض جديد
    let lastNum = parseInt(localStorage.getItem("lastQuoteNum")) || 0;
    let newNum = lastNum + 1;
    inQuoteNum.value = newNum;
    qNumber.innerText = newNum;

    qDate.innerText = new Date().toLocaleDateString('ar-SA');

    // حفظ الرقم الجديد فورًا
    localStorage.setItem("lastQuoteNum", newNum);
}

// --- تنزيل PDF ---
function exportPDF() {
    html2pdf().set({
        filename: 'عرض_سعر_' + qNumber.innerText + '.pdf',
        margin: 5,
        html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
        jsPDF: { format: 'a4', orientation: 'portrait' }
    }).from(document.querySelector('.quote-paper')).save();
}

// --- عند تحميل الصفحة ---
window.onload = () => {
    refreshQuoteList();
    initQuoteNumber();
};
