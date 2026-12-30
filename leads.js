
let leads = JSON.parse(
    localStorage.getItem("leads")
) || [];

const leadForm = document.getElementById("leadForm");
const leadTable = document.getElementById("leadTable");
const leadSearch = document.getElementById("leadSearch");
const statusFilter = document.getElementById("statusFilter");

// Save leads to localStorage

function saveLeads() {
    localStorage.setItem("leads", JSON.stringify(leads));
}

// Display leads

function displayLeads(data = leads) {

    leadTable.innerHTML = "";

    data.forEach(function(lead) {

        const row = document.createElement("tr");

        [
            lead.name,
            lead.email,
            lead.phone,
            lead.representative
        ].forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const statusLabel = document.createElement("span");

        statusLabel.className = "lead-status";
        statusLabel.textContent = lead.status;

        statusCell.appendChild(statusLabel);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn edit-btn";

        editButton.onclick = function() {
            editLead(lead.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";

        deleteButton.onclick = function() {
            deleteLead(lead.id);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        leadTable.appendChild(row);

    });

}

// Add or update lead

leadForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("leadId").value;

    const lead = {
        id: id || Date.now().toString(),
        name: document.getElementById("leadName").value.trim(),
        email: document.getElementById("leadEmail").value.trim(),
        phone: document.getElementById("leadPhone").value.trim(),
        representative: document.getElementById("representative").value,
        status: document.getElementById("leadStatus").value
    };

    if (id) {

        leads = leads.map(function(item) {
            return item.id === id ? lead : item;
        });

    } else {

        leads.push(lead);

    }

    saveLeads();
    leadForm.reset();

    document.getElementById("leadId").value = "";
    document.getElementById("leadSaveBtn").textContent = "Add Lead";

    filterLeads();

});

// Edit lead

function editLead(id) {

    const lead = leads.find(function(item) {
        return item.id === id;
    });

    if (!lead) return;

    document.getElementById("leadId").value = lead.id;
    document.getElementById("leadName").value = lead.name;
    document.getElementById("leadEmail").value = lead.email;
    document.getElementById("leadPhone").value = lead.phone;
    document.getElementById("representative").value = lead.representative;
    document.getElementById("leadStatus").value = lead.status;

    document.getElementById("leadSaveBtn").textContent = "Update Lead";

    window.scrollTo({ top: 0, behavior: "smooth" });

}

// Delete lead

function deleteLead(id) {

    if (confirm("Are you sure you want to delete this lead?")) {

        leads = leads.filter(function(item) {
            return item.id !== id;
        });

        saveLeads();
        filterLeads();

    }

}

// Search and filter leads

function filterLeads() {

    const searchValue = leadSearch.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredLeads = leads.filter(function(lead) {

        const matchesSearch =
            lead.name.toLowerCase().includes(searchValue) ||
            lead.email.toLowerCase().includes(searchValue) ||
            lead.representative.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "All" ||
            lead.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });

    displayLeads(filteredLeads);

}

leadSearch.addEventListener("input", filterLeads);
statusFilter.addEventListener("change", filterLeads);

// Initial display

displayLeads();
