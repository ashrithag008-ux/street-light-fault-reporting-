const form = document.getElementById("faultForm");
const message = document.getElementById("message");

const historySection = document.createElement("section");
historySection.id = "history";

historySection.innerHTML = `
    <h2>Complaint History</h2>
    <div id="complaintList"></div>
`;

document.getElementById("about").before(historySection);

function getComplaints() {
    return JSON.parse(localStorage.getItem("complaints") || "[]");
}

function displayComplaints() {
    const complaints = getComplaints();
    const list = document.getElementById("complaintList");

    list.innerHTML = "";

    if (complaints.length === 0) {
        list.textContent = "No complaints submitted yet.";
        return;
    }

    complaints.forEach(function(item) {
        const card = document.createElement("div");
card.innerHTML = `
            <h3>${item.id}</h3>
            <p>Name: ${item.name}</p>
            <p>Location: ${item.location}</p>
            <p>Fault: ${item.fault}</p>
            <p>Date: ${item.date}</p>
            <p>Status: <strong>${item.status}</strong></p>
        `;
        const heading = document.createElement("h3");
        heading.textContent = item.id;

        const details = document.createElement("p");
        details.textContent =
            "Name: " + item.name +
            " | Location: " + item.location +
            " | Fault: " + item.fault;

        const date = document.createElement("p");
        date.textContent = "Date: " + item.date;

        const status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        card.append(heading, details, date, status);
        card.style.padding = "15px";
        card.style.margin = "12px 0";
        card.style.border = "1px solid #ccc";
        card.style.borderRadius = "8px";

        list.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const location = document.getElementById("location").value;
    const fault = document.getElementById("fault").value;

    const complaint = {
        id: "SLF-" + Date.now(),
        name: name,
        location: location,
        fault: fault,
        date: new Date().toLocaleString(),
        status: "Pending"
    };

    const complaints = getComplaints();
    complaints.push(complaint);

    localStorage.setItem("complaints", JSON.stringify(complaints));

    message.textContent = "Complaint submitted successfully! ID: " + complaint.id;

    form.reset();
    displayComplaints();
});

displayComplaints();