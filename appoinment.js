document.addEventListener("DOMContentLoaded", function () {
    const appointmentRecords = document.getElementById("appointmentRecords");
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  
    if (appointments.length === 0) {
      appointmentRecords.innerHTML = "<li>No appointments found.</li>";
    } else {
      appointments.forEach((appointment, index) => {
        const listItem = document.createElement("li");
        listItem.innerHTML = `
          <strong>Name:</strong> ${appointment.name} <br>
          <strong>Service(s):</strong> ${appointment.service} <br>
          <strong>Date:</strong> ${appointment.date} <br>
          <strong>Time:</strong> ${appointment.time} <br>
          <button onclick="cancelAppointment(${index})">Cancel</button>
          <hr>
        `;
        appointmentRecords.appendChild(listItem);
      });
    }
  });
  
  function cancelAppointment(index) {
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.splice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    window.location.reload();
  }
  