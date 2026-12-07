async function loadEvent() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    const response = await fetch(
        "event.php?id=" + encodeURIComponent(id)
    );

    if (!response.ok) {
        throw new Error("Event not found");
    }

    const event = await response.json();

    document.getElementById("event-name").textContent =
        event.name;

    document.getElementById("event-description").textContent =
        event.description;

    document.getElementById("event-date").textContent =
        "Date: " + event.event_date;

    document.getElementById("event-start").textContent =
        "Start Time: " + event.start_time;

    document.getElementById("event-end").textContent =
        "End Time: " + event.end_time;

    document.getElementById("event-cost").textContent =
        "Cost: $" + event.cost;

    document.getElementById("event-rsvp").textContent =
        "RSVP Count: " + event.rsvp_count;
}

loadEvent().catch(error => {
    document.getElementById("event-details").textContent =
        error.message;
});