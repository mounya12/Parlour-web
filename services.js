const addButtons = document.querySelectorAll('.add-btn');
const checkoutBtn = document.getElementById('checkout-btn');
let selectedServices = [];

addButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const serviceName = card.getAttribute('data-service');

    if (selectedServices.includes(serviceName)) {
      selectedServices = selectedServices.filter(s => s !== serviceName);
      button.textContent = 'Add';
      button.classList.remove('selected');
    } else {
      selectedServices.push(serviceName);
      button.textContent = 'Remove';
      button.classList.add('selected');
    }

    checkoutBtn.disabled = selectedServices.length === 0;
  });
});

checkoutBtn.addEventListener('click', () => {
  if (selectedServices.length > 0) {
    const params = new URLSearchParams();
    params.set('services', selectedServices.join(', '));
    window.location.href = `booking.html?${params.toString()}`;
  }
});
