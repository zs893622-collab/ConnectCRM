
let followups = JSON.parse(
    localStorage.getItem("followups")
) || [];

const followupForm = document.getElementById("followupForm");
const followupTable = document.getElementById("followupTable");
const followupSearch = document.getElementById("followupSearch");

// Save follow-ups

function saveFollowups() {
    localStorage.setItem(
        "followups",
        JSON.stringify(followups)
    );
}

// Display follow-ups

function displayFollowups(data = followups) {

    followupTable.innerHTML = "";

    data.forEach(function(item) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = item.personName;

        const dateCell = document.createElement("td");
        dateCell.textContent = item.date;

        const notesCell = document.createElement("td");
        notesCell.textContent = item.notes;

        const statusCell = document.createElement("td");
        const statusLabel = document.createElement("span");

        statusLabel.textContent = item.status;
        statusLabel.className =
            "followup-status " + item.status.toLowerCase();

        statusCell.appendChild(statusLabel);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn edit-btn";

        editButton.onclick = function() {
            editFollowup(item.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";

        deleteButton.onclick = function() {
            deleteFollowup(item.id);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(dateCell);
        row.appendChild(notesCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        followupTable.appendChild(row);

    });

}

// Add or update follow-up

followupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("followupId").value;

    const followup = {
        id: id || Date.now().toString(),

        personName: document.getElementById("personName").value.trim(),

        date: document.getElementById("followupDate").value,

        notes: document.getElementById("followupNotes").value.trim(),

        status: document.getElementById("followupStatus").value
    };

    if (id) {

        followups = followups.map(function(item) {
            return item.id === id ? followup : item;
        });

    } else {

        followups.push(followup);

    }

    saveFollowups();

    followupForm.reset();

    document.getElementById("followupId").value = "";

    document.getElementById("followupSaveBtn").textContent =
        "Add Follow-up";

    searchFollowups();

});

// Edit follow-up

function editFollowup(id) {

    const item = followups.find(function(followup) {
        return followup.id === id;
    });

    if (!item) return;

    document.getElementById("followupId").value = item.id;
    document.getElementById("personName").value = item.personName;
    document.getElementById("followupDate").value = item.date;
    document.getElementById("followupNotes").value = item.notes;
    document.getElementById("followupStatus").value = item.status;

    document.getElementById("followupSaveBtn").textContent =
        "Update Follow-up";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Delete follow-up

function deleteFollowup(id) {

    if (confirm("Are you sure you want to delete this follow-up?")) {

        followups = followups.filter(function(item) {
            return item.id !== id;
        });

        saveFollowups();
        searchFollowups();

    }

}

// Search follow-ups

function searchFollowups() {

    const value = followupSearch.value.toLowerCase();

    const filtered = followups.filter(function(item) {

        return item.personName.toLowerCase().includes(value) ||
               item.notes.toLowerCase().includes(value) ||
               item.status.toLowerCase().includes(value);

    });

    displayFollowups(filtered);

}

followupSearch.addEventListener("input", searchFollowups);

// Initial display

displayFollowups();
