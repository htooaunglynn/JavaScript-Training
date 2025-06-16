// Namespace setup
var NX = (typeof NX == 'undefined') ? {} : NX;
NX.data = (typeof NX.data == 'undefined') ? {} : NX.data;
NXINVOICE = (typeof NXINVOICE == 'undefined') ? {} : NXINVOICE;
NXINVOICE.DATA = {};
NXINVOICE.DOM = {};
NXINVOICE.CALC = {};

// Logging function
NX.log = function (data1, data2) {
    if (data1 != undefined) console.log(data1);
    if (data2 != undefined) console.log(data2);
};

// UUID Generator
NX.uniqueID = function () {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0,
            v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

// Add a new item input set
NXINVOICE.DOM.addItem = function () {
    const itemDiv = document.createElement("div");
    itemDiv.className = "item";

    itemDiv.innerHTML = `
                <input type="text" placeholder="Item Name" class="name">
                <input type="number" placeholder="Qty" class="qty" value="1">
                <input type="number" placeholder="Price" class="price" value="0.00">
            `;

    document.getElementById("items").appendChild(itemDiv);
};

// Calculate total from items
NXINVOICE.DOM.calculate = function () {
    let total = 0;
    const items = document.querySelectorAll(".item");

    items.forEach(item => {
        const qty = parseFloat(item.querySelector(".qty").value) || 0;
        const price = parseFloat(item.querySelector(".price").value) || 0;
        total += qty * price;
    });

    document.getElementById("total").textContent = total.toFixed(2);

    const invoiceId = NX.uniqueID();
    document.getElementById("invoice-id").textContent = invoiceId;

    NX.log("Total calculated: $" + total.toFixed(2), "Invoice ID: " + invoiceId);
};

// Initialize with one item row
window.onload = function () {
    NXINVOICE.DOM.addItem();
};