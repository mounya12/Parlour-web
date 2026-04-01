// booking.js
document.addEventListener("DOMContentLoaded", () => {
    // Define prices for the services (In INR)
    const servicesData = {
        "Haircut": 500,
        "Facial": 700,
        "Nail Care": 400,
        "Makeup": 1000,
        "Hair Spa": 600,
        "Pedicure": 350,
        "Manicure": 300,
        "Waxing": 250,
        "Threading": 150,
        "Bridal Makeup": 5000,
        "Saree Draping": 1500
        // Add more services and their prices here
    };

    const serviceCheckboxes = document.querySelectorAll(".service-checkbox");
    let selectedServices = [];
    let totalAmount = 0;

    // Listen for changes in the checkboxes
    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            selectedServices = [];
            totalAmount = 0;

            serviceCheckboxes.forEach(service => {
                if (service.checked) {
                    const serviceName = service.getAttribute("data-name");
                    const servicePrice = servicesData[serviceName];
                    selectedServices.push(serviceName);
                    totalAmount += servicePrice;
                }
            });

            // Save the selected services and total amount to localStorage
            localStorage.setItem("selectedServices", JSON.stringify(selectedServices));
            localStorage.setItem("selectedTotal", totalAmount);
        });
    });

    // Auto-fill selected services from URL parameter if any
    const urlParams = new URLSearchParams(window.location.search);
    const servicesFromUrl = urlParams.get('services');
    if (servicesFromUrl) {
        document.getElementById("service").value = decodeURIComponent(servicesFromUrl);
    }

    // Booking Form Submission
    document.getElementById("bookingForm").addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const service = selectedServices.join(", "); // Use the selected services
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        const appointment = { name, service, date, time };

        // Store appointments in localStorage
        let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
        appointments.push(appointment);

        localStorage.setItem("appointments", JSON.stringify(appointments));

        // Store customer name for billing
        localStorage.setItem("lastCustomerName", name);

        alert("Appointment booked successfully!");

        // Reset form after submission
        document.getElementById("bookingForm").reset();
    });
});
