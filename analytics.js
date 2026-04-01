document.addEventListener("DOMContentLoaded", function() {
    // Revenue Chart
    const revenueChart = new Chart(document.getElementById("revenueChart"), {
        type: "bar",
        data: {
            labels: ["January", "February", "March", "April", "May", "June"],
            datasets: [{
                label: "Revenue (₹)",
                data: [50000, 60000, 75000, 82000, 90000, 95000],
                backgroundColor: "rgba(75, 192, 192, 0.6)"
            }]
        }
    });

    // Appointments Chart
    const appointmentsChart = new Chart(document.getElementById("appointmentsChart"), {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{
                label: "Total Appointments",
                data: [120, 150, 180, 200, 250, 300],
                borderColor: "rgba(255, 99, 132, 1)",
                fill: false
            }]
        }
    });

    // Popular Services Chart with Descriptions
    const serviceData = [30, 25, 15, 20, 10];
    const totalServices = serviceData.reduce((a, b) => a + b, 0); // Calculate total

    const servicesChart = new Chart(document.getElementById("servicesChart"), {
        type: "pie",
        data: {
            labels: ["Haircut", "Facial", "Manicure", "Pedicure", "Hair Color"],
            datasets: [{
                label: "Most Used Services",
                data: serviceData,
                backgroundColor: [
                    "rgba(255, 99, 132, 0.6)",
                    "rgba(54, 162, 235, 0.6)",
                    "rgba(255, 206, 86, 0.6)",
                    "rgba(75, 192, 192, 0.6)",
                    "rgba(153, 102, 255, 0.6)"
                ]
            }]
        },
        options: {
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(tooltipItem) {
                            let value = serviceData[tooltipItem.dataIndex];
                            let percentage = ((value / totalServices) * 100).toFixed(1);
                            return `${tooltipItem.label}: ${value} (${percentage}%)`;
                        }
                    }
                },
                legend: {
                    display: true,
                    position: "bottom"
                }
            }
        }
    });
});
