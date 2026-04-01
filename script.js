document.addEventListener("DOMContentLoaded", function () {
    // Service descriptions for each service type
    const serviceDescriptions = {
        facial: "✨ Our Facial & Skincare services include deep cleansing, exfoliation, and hydrating masks to give you a radiant glow.",
        hairstyling: "💇‍♀️ Get the latest and trendiest haircuts, coloring, and styling from our expert hairstylists!",
        manicure: "💅 Our Manicure & Pedicure treatments provide relaxation while ensuring your nails look their absolute best."
    };

    // Event Listener for Clicking on Service Images
    document.querySelectorAll('.service-img').forEach(img => {
        img.addEventListener('click', function () {
            // Find the nearest .service-description and update its text
            const serviceContainer = this.closest('.service');
            const descriptionElem = serviceContainer.querySelector('.service-description');
            const serviceType = this.dataset.service;
            
            // Toggle visibility of description
            if (descriptionElem.style.display === "block") {
                descriptionElem.style.display = "none"; // Hide if already visible
            } else {
                // Hide all descriptions first
                document.querySelectorAll('.service-description').forEach(desc => desc.style.display = "none");
                
                // Show only the clicked service's description
                descriptionElem.textContent = serviceDescriptions[serviceType];
                descriptionElem.style.display = "block";
            }
        });
    });
});
