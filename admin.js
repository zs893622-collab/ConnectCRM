
const customers = JSON.parse(localStorage.getItem("customers")) || [];
const leads = JSON.parse(localStorage.getItem("leads")) || [];
const followups = JSON.parse(localStorage.getItem("followups")) || [];
const activities = JSON.parse(localStorage.getItem("activities")) || [];

document.getElementById("adminCustomers").textContent = customers.length;
document.getElementById("adminLeads").textContent = leads.length;
document.getElementById("adminFollowups").textContent = followups.length;
document.getElementById("adminActivities").textContent = activities.length;

document.getElementById("adminNew").textContent =
    leads.filter(lead => lead.status === "New").length;

document.getElementById("adminContacted").textContent =
    leads.filter(lead => lead.status === "Contacted").length;

document.getElementById("adminInterested").textContent =
    leads.filter(lead => lead.status === "Interested").length;

document.getElementById("adminConverted").textContent =
    leads.filter(lead => lead.status === "Converted").length;

document.getElementById("adminLost").textContent =
    leads.filter(lead => lead.status === "Lost").length;
