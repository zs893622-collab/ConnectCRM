
const leads = JSON.parse(localStorage.getItem("leads")) || [];

const totalLeads = leads.length;
const convertedLeads = leads.filter(
    lead => lead.status === "Converted"
).length;

const lostLeads = leads.filter(
    lead => lead.status === "Lost"
).length;

const rate = totalLeads === 0
    ? 0
    : ((convertedLeads / totalLeads) * 100).toFixed(1);

document.getElementById("reportTotalLeads").textContent = totalLeads;
document.getElementById("reportConverted").textContent = convertedLeads;
document.getElementById("reportLost").textContent = lostLeads;
document.getElementById("conversionRate").textContent = rate + "%";
