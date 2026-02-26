document.getElementById('services-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const selectedServices = Array.from(document.querySelectorAll('input[name="service"]:checked'));
    if (selectedServices.length == 0) {
        alert('Please select at least one service.');
        return;
    }	

    const servicesData = selectedServices.map(service => service.value).join(',');
    window.location.href = `summary.html?services=${encodeURIComponent(servicesData)}`;
});

