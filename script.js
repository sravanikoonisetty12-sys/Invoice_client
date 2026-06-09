// ================================
// Page Loaded
// ================================

console.log("Invoices Page Loaded Successfully");


// ================================
// Sidebar Active Menu
// ================================

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        item.classList.add("active");

    });

});


// ================================
// Search Functionality
// ================================

const searchInput =
document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", () => {

        const searchValue =
        searchInput.value.toLowerCase();

        const rows =
        document.querySelectorAll(
            "#invoiceTable tbody tr"
        );

        rows.forEach(row => {

            const rowText =
            row.innerText.toLowerCase();

            if(
                rowText.includes(searchValue)
            ){
                row.style.display = "";
            }
            else{
                row.style.display = "none";
            }

        });

    });

}


// ================================
// Status Filter
// ================================

const statusFilter =
document.getElementById("statusFilter");

if(statusFilter){

    statusFilter.addEventListener(
        "change",
        () => {

        const selectedStatus =
        statusFilter.value.toLowerCase();

        const rows =
        document.querySelectorAll(
            "#invoiceTable tbody tr"
        );

        rows.forEach(row => {

            const status =
            row.querySelector(".status")
            .innerText
            .toLowerCase();

            if(
                selectedStatus === "all" ||
                status.includes(selectedStatus)
            ){
                row.style.display = "";
            }
            else{
                row.style.display = "none";
            }

        });

    });

}


// ================================
// New Invoice Button
// ================================

const newBtn =
document.querySelector(".new-btn");

const tableBody =
document.querySelector(
    "#invoiceTable tbody"
);

if(newBtn){

    newBtn.addEventListener(
        "click",
        () => {

        const invoiceNo =
        prompt(
            "Enter Invoice Number"
        );

        if(!invoiceNo) return;

        const description =
        prompt(
            "Enter Description"
        );

        if(!description) return;

        const amount =
        prompt(
            "Enter Amount"
        );

        if(!amount) return;

        const dueDate =
        prompt(
            "Enter Due Date"
        );

        if(!dueDate) return;

        const row =
        document.createElement("tr");

        row.innerHTML = `
            <td>${invoiceNo}</td>

            <td>${description}</td>

            <td>
                ${new Date()
                .toLocaleDateString()}
            </td>

            <td>${dueDate}</td>

            <td>$${amount}</td>

            <td>
                <span class="status draft">
                    Draft
                </span>
            </td>

            <td>

                <button class="action-btn view-btn">
                    View
                </button>

                <button class="action-btn pdf-btn">
                    PDF
                </button>

            </td>
        `;

        tableBody.appendChild(row);

        alert(
            "Invoice Added Successfully!"
        );

    });

}


// ================================
// View / Pay / PDF Buttons
// ================================

document.addEventListener(
    "click",
    (e) => {

    // View Button

    if(
        e.target.innerText
        .includes("View")
    ){

        alert(
            "Opening Invoice..."
        );

    }

    // Pay Button

    if(
        e.target.innerText
        .includes("Pay")
    ){

        alert(
            "Redirecting to Payment..."
        );

    }

    // PDF Button

    if(
        e.target.innerText
        .includes("PDF")
    ){

        alert(
            "Downloading PDF..."
        );

    }

});


// ================================
// Table Row Hover Effect
// ================================

const rows =
document.querySelectorAll(
    "#invoiceTable tbody tr"
);

rows.forEach(row => {

    row.addEventListener(
        "mouseenter",
        () => {

        row.style.background =
        "#f8f9ff";

    });

    row.addEventListener(
        "mouseleave",
        () => {

        row.style.background =
        "";

    });

});