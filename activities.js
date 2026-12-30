
let activities = JSON.parse(
    localStorage.getItem("activities")
) || [];

const activityForm = document.getElementById("activityForm");
const activityTable = document.getElementById("activityTable");
const activitySearch = document.getElementById("activitySearch");

// Save activities

function saveActivities() {
    localStorage.setItem(
        "activities",
        JSON.stringify(activities)
    );
}

// Display activities

function displayActivities(data = activities) {

    activityTable.innerHTML = "";

    data.forEach(function(item) {

        const row = document.createElement("tr");

        [
            item.name,
            item.type,
            item.description,
            item.date
        ].forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn edit-btn";

        editButton.onclick = function() {
            editActivity(item.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";

        deleteButton.onclick = function() {
            deleteActivity(item.id);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        activityTable.appendChild(row);

    });

}

// Add or update activity

activityForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("activityId").value;

    const activity = {
        id: id || Date.now().toString(),
        name: document.getElementById("activityName").value.trim(),
        type: document.getElementById("activityType").value,
        description: document.getElementById("activityDescription").value.trim(),
        date: document.getElementById("activityDate").value
    };

    if (id) {

        activities = activities.map(function(item) {
            return item.id === id ? activity : item;
        });

    } else {

        activities.push(activity);

    }

    saveActivities();

    activityForm.reset();

    document.getElementById("activityId").value = "";

    document.getElementById("activitySaveBtn").textContent =
        "Add Activity";

    searchActivities();

});

// Edit activity

function editActivity(id) {

    const item = activities.find(function(activity) {
        return activity.id === id;
    });

    if (!item) return;

    document.getElementById("activityId").value = item.id;
    document.getElementById("activityName").value = item.name;
    document.getElementById("activityType").value = item.type;
    document.getElementById("activityDescription").value = item.description;
    document.getElementById("activityDate").value = item.date;

    document.getElementById("activitySaveBtn").textContent =
        "Update Activity";

    window.scrollTo({ top: 0, behavior: "smooth" });

}

// Delete activity

function deleteActivity(id) {

    if (confirm("Are you sure you want to delete this activity?")) {

        activities = activities.filter(function(item) {
            return item.id !== id;
        });

        saveActivities();
        searchActivities();

    }

}

// Search activities

function searchActivities() {

    const value = activitySearch.value.toLowerCase();

    const filtered = activities.filter(function(item) {

        return item.name.toLowerCase().includes(value) ||
               item.type.toLowerCase().includes(value) ||
               item.description.toLowerCase().includes(value);

    });

    displayActivities(filtered);

}

activitySearch.addEventListener("input", searchActivities);

// Initial display

displayActivities();
