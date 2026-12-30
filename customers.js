
// Get saved customers from localStorage

let customers = JSON.parse(
    localStorage.getItem("customers")
) || [];

const form = document.getElementById("customerForm");
const table = document.getElementById("customerTable");
const search = document.getElementById("search");

// Display customers

function displayCustomers(data = customers) {

    table.innerHTML = "";

    data.forEach(function(customer) {

        let row = document.createElement("tr");

        [
            customer.name,
            customer.email,
            customer.phone,
            customer.company
        ].forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actions = document.createElement("td");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "action-btn edit-btn";
        editBtn.onclick = function() {
            editCustomer(customer.id);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "action-btn delete-btn";
        deleteBtn.onclick = function() {
            deleteCustomer(customer.id);
        };

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        row.appendChild(actions);
        table.appendChild(row);

    });

}

// Save customer

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("customerId").value;

    const customer = {
        id: id || Date.now().toString(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        company: document.getElementById("company").value.trim()
    };

    if (id) {

        customers = customers.map(function(item) {
            return item.id === id ? customer : item;
        });

    } else {

        customers.push(customer);

    }

    saveCustomers();

    form.reset();
    document.getElementById("customerId").value = "";
    document.getElementById("saveBtn").textContent = "Add Customer";

    displayCustomers();

});

// Edit customer

function editCustomer(id) {

    const customer = customers.find(function(item) {
        return item.id === id;
    });

    if (!customer) return;

    document.getElementById("customerId").value = customer.id;
    document.getElementById("name").value = customer.name;
    document.getElementById("email").value = customer.email;
    document.getElementById("phone").value = customer.phone;
    document.getElementById("company").value = customer.company;

    document.getElementById("saveBtn").textContent = "Update Customer";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Delete customer

function deleteCustomer(id) {

    if (confirm("Are you sure you want to delete this customer?")) {

        customers = customers.filter(function(item) {
            return item.id !== id;
        });

        saveCustomers();
        displayCustomers();

    }

}

// Save data

function saveCustomers() {

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

}

// Search customers

search.addEventListener("input", function() {

    const value = search.value.toLowerCase();

    const filtered = customers.filter(function(customer) {

        return customer.name.toLowerCase().includes(value) ||
               customer.email.toLowerCase().includes(value) ||
               customer.company.toLowerCase().includes(value);

    });

    displayCustomers(filtered);

});

// Initial display

displayCustomers();
