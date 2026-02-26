const params = new URLSearchParams(window.location.search);
const services = params.get('services').split(',');

const summaryDiv = document.getElementById('summary');
let totalCost = 0;

// Display selected services and calculate total cost
services.forEach(service => {
    const [name, cost] = service.split(':');
    totalCost += parseFloat(cost);
    summaryDiv.innerHTML += `<p>${name} - $${cost}</p>`;
});

// Display total cost
document.getElementById('total').innerHTML = `<h2>Grand Total: $${totalCost}</h2>`;

// Back button functionality
document.getElementById('prev-btn').addEventListener('click', function() {
    window.location.href = 'services.html';
});

// Proceed button functionality
document.getElementById('proceed-btn').addEventListener('click', function() {
    localStorage.setItem('selectedServices', services.join(',')); // Optional
    window.location.href = 'customer.html';
});
