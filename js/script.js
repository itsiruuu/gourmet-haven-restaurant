document.addEventListener("DOMContentLoaded", function () {
    // Requirement 7: Current Date & Time Display Using JavaScript
    function updateDateTime() {
        const dateTimeElement = document.getElementById("current-date-time");
        if (dateTimeElement) {
            const now = new Date();
            const options = { 
                weekday: 'short', 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit', 
                second: '2-digit' 
            };
            dateTimeElement.innerHTML = `<i class="far fa-clock me-1"></i> ${now.toLocaleDateString('en-US', options)}`;
        }
    }
    
    // Set Interval to update timestamp live every second
    setInterval(updateDateTime, 1000);
    updateDateTime();

    // Handle Reservation Form Action (Popup Modal alternative)
    const reserveForm = document.getElementById("reservationForm");
    if (reserveForm) {
        reserveForm.addEventListener("submit", function (e) {
            e.preventDefault();
            // Show verification notification popup triggered by code block
            alert("Reservation Successful!\nYour booking inquiry has been recorded. A summary confirmation code was sent to your email.");
            reserveForm.reset();
        });
    }
});