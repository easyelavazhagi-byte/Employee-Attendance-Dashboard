
        const form = document.getElementById("attendanceForm");
const tableBody = document.getElementById("tableBody");

let editRow = null;

// Date & Time
function updateDateTime() {
    const now = new Date();
    document.getElementById("dateTime").innerHTML =
        now.toLocaleDateString() + " | " + now.toLocaleTimeString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Submit Form
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("empId").value.trim();
    const name = document.getElementById("empName").value.trim();
    const dept = document.getElementById("department").value;
    const working = parseInt(document.getElementById("workingDays").value);
    const present = parseInt(document.getElementById("presentDays").value);
    const leave = parseInt(document.getElementById("leaveDays").value);

    if (
        id === "" ||
        name === "" ||
        dept === "" ||
        isNaN(working) ||
        isNaN(present) ||
        isNaN(leave)
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (present > working) {
        alert("Present Days cannot be greater than Working Days.");
        return;
    }

    if (leave > working) {
        alert("Leave Days cannot be greater than Working Days.");
        return;
    }

    let percentage = ((present / working) * 100).toFixed(1);

    let status = "";
    let statusClass = "";

    if (percentage >= 90) {
        status = "Excellent";
        statusClass = "excellent";
    } else if (percentage >= 75) {
        status = "Good";
        statusClass = "good";
    } else if (percentage >= 50) {
        status = "Average";
        statusClass = "average";
    } else {
        status = "Poor";
        statusClass = "poor";
    }

    if (editRow == null) {

        let row = tableBody.insertRow();

        row.innerHTML = `
            <td>${id}</td>
            <td>${name}</td>
            <td>${dept}</td>
            <td>${percentage}%</td>

            <td>
                <div class="progress">
                    <div class="progress-bar" style="width:${percentage}%">
                        ${percentage}%
                    </div>
                </div>
            </td>

            <td>
                <span class="status ${statusClass}">
                    ${status}
                </span>
            </td>

            <td>
                <button class="edit-btn" onclick="editEmployee(this)">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteEmployee(this)">
                    Delete
                </button>
            </td>
        `;

    } else {

        editRow.cells[0].innerHTML = id;
        editRow.cells[1].innerHTML = name;
        editRow.cells[2].innerHTML = dept;
        editRow.cells[3].innerHTML = percentage + "%";

        editRow.cells[4].innerHTML = `
            <div class="progress">
                <div class="progress-bar" style="width:${percentage}%">
                    ${percentage}%
                </div>
            </div>
        `;

        editRow.cells[5].innerHTML = `
            <span class="status ${statusClass}">
                ${status}
            </span>
        `;

        editRow = null;
    }

    form.reset();
    updateCards();
});

// Delete
function deleteEmployee(btn) {

    if (confirm("Delete this employee?")) {

        let row = btn.parentElement.parentElement;
        row.remove();

        updateCards();
    }
}

// Edit
function editEmployee(btn) {

    editRow = btn.parentElement.parentElement;

    document.getElementById("empId").value =
        editRow.cells[0].innerHTML;

    document.getElementById("empName").value =
        editRow.cells[1].innerHTML;

    document.getElementById("department").value =
        editRow.cells[2].innerHTML;

    let attendance =
        parseFloat(editRow.cells[3].innerHTML);

    document.getElementById("workingDays").value = 100;
    document.getElementById("presentDays").value = attendance;
    document.getElementById("leaveDays").value = 100 - attendance;
}

// Search
document.getElementById("searchInput")
.addEventListener("keyup", function () {

    let filter = this.value.toUpperCase();

    let rows = tableBody.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {

        let name = rows[i].cells[1].textContent;

        if (name.toUpperCase().indexOf(filter) > -1) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }
    }
});

// Dashboard Cards
function updateCards() {

    let rows = tableBody.rows;

    let total = rows.length;
    let excellent = 0;
    let good = 0;
    let poor = 0;

    for (let i = 0; i < rows.length; i++) {

        let status = rows[i].cells[5].innerText;

        if (status.includes("Excellent")) {
            excellent++;
        }
        else if (status.includes("Good")) {
            good++;
        }
        else if (status.includes("Poor")) {
            poor++;
        }
    }

    document.getElementById("totalEmployee").innerHTML = total;
    document.getElementById("excellentCount").innerHTML = excellent;
    document.getElementById("goodCount").innerHTML = good;
    document.getElementById("poorCount").innerHTML = poor;
}