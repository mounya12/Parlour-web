// billing.js

// Function to fetch user appointments (Example)
async function getUserAppointments() {
    // Simulated API response
    return {
      customerName: "Mounya",
      services: ["Haircut", "Facial"],
      baseAmount: 1200
    };
  }
  
  // Get elements from the DOM
  const customerNameElem = document.getElementById("customer-name");
  const serviceListElem = document.getElementById("service-list");
  const baseAmountElem = document.getElementById("base-amount");
  const gstAmountElem = document.getElementById("gst-amount");
  const totalWithGstElem = document.getElementById("total-with-gst");
  const printButton = document.getElementById("print-invoice");
  
  // Function to update the invoice
  async function updateInvoice() {
    try {
      const appointmentData = await getUserAppointments();
  
      // Update invoice details dynamically
      customerNameElem.textContent = appointmentData.customerName;
      serviceListElem.textContent = appointmentData.services.join(", ");
      baseAmountElem.textContent = `₹${appointmentData.baseAmount.toFixed(2)}`;
  
      // Calculate GST and total
      const gstAmount = appointmentData.baseAmount * 0.18; // GST rate 18%
      const totalWithGst = appointmentData.baseAmount + gstAmount;
  
      // Update GST and total on the invoice
      gstAmountElem.textContent = `₹${gstAmount.toFixed(2)}`;
      totalWithGstElem.textContent = `₹${totalWithGst.toFixed(2)}`;
  
      // Show the print button
      printButton.style.display = "block";
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  }
  
  // Call the updateInvoice function on page load
  updateInvoice();
  
  // Add event listener for printing
  printButton.addEventListener("click", () => {
    window.print();
  });
  