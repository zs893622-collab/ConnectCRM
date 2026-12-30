
let leads = JSON.parse(
    localStorage.getItem("leads")
) || [];

const stages = {
    New: "newLeads",
    Contacted: "contactedLeads",
    Interested: "interestedLeads",
    Converted: "convertedLeads",
    Lost: "lostLeads"
};

// Display pipeline

function displayPipeline() {

    Object.values(stages).forEach(function(id) {
        document.getElementById(id).innerHTML = "";
    });

    document.getElementById("totalLeads").textContent =
        "Total Leads: " + leads.length;

    Object.keys(stages).forEach(function(status) {

        const container = document.getElementById(stages[status]);

        const filteredLeads = leads.filter(function(lead) {
            return lead.status === status;
        });

        if (filteredLeads.length === 0) {
            container.innerHTML =
                '<p class="empty-message">No leads available</p>';
        }

        filteredLeads.forEach(function(lead) {

            const card = document.createElement("div");
            card.className = "pipeline-card";

            const name = document.createElement("h4");
            name.textContent = lead.name;

            const email = document.createElement("p");
            email.textContent = lead.email;

            const representative = document.createElement("p");
            representative.textContent =
                "Assigned to: " + lead.representative;

            const select = document.createElement("select");

            Object.keys(stages).forEach(function(stage) {

                const option = document.createElement("option");
                option.value = stage;
                option.textContent = stage;

                if (stage === lead.status) {
                    option.selected = true;
                }

                select.appendChild(option);

            });

            select.addEventListener("change", function() {

                lead.status = select.value;

                localStorage.setItem(
                    "leads",
                    JSON.stringify(leads)
                );

                displayPipeline();

            });

            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(representative);
            card.appendChild(select);

            container.appendChild(card);

        });

    });

}

// Initial display

displayPipeline();
