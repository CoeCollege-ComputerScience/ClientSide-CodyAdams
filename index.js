let events = [];

async function loadEvents() {

    const response = await fetch("events.php");

    if (!response.ok) {
        throw new Error("Unable to retrieve events");
    }

    events = await response.json();

    displayEvents(events);
}

function displayEvents(events) {

    const container = document.getElementById("event-list");

    container.innerHTML = "";

    events.forEach(event => {

        const card = document.createElement("a");

        card.className = "event-card";

        card.href = "event.html?id=" + event.event_id;

        const title = document.createElement("h3");
        title.textContent = event.name;

        const date = document.createElement("p");
        date.textContent = "Date: " + event.event_date;

        const cost = document.createElement("p");
        cost.textContent = "Cost: $" + event.cost;

        card.append(title, date, cost);

        container.appendChild(card);
    });
}

loadEvents().catch(error => {
    document.getElementById("event-list").textContent =
        error.message;
});