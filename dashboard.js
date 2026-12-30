
const customers = JSON.parse(localStorage.getItem("customers")) || [];
const leads = JSON.parse(localStorage.getItem("leads")) || [];

const newLeads = leads.filter(
    lead => lead.status === "New"
).length;

const activeDeals = leads.filter(
    lead => lead.status === "Contacted" ||
            lead.status === "Interested"
).length;

const convertedLeads = leads.filter(
    lead => lead.status === "Converted"
).length;

document.getElementById("dashboardCustomers").textContent =
    customers.length;

document.getElementById("dashboardLeads").textContent =
    newLeads;

document.getElementById("dashboardDeals").textContent =
    activeDeals;

document.getElementById("dashboardConverted").textContent =
    convertedLeads;

// Display recent customers
const customerTable = document.getElementById(
    "dashboardCustomerTable"
);

customerTable.innerHTML = "";

customers.slice(-5).reverse().forEach(customer => {

    const row = document.createElement("tr");

    [customer.name, customer.email, customer.phone, customer.company]
        .forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "";
            row.appendChild(cell);
        });

    customerTable.appendChild(row);
});
