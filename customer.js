document.getElementById('customer-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const confirmBooking = document.getElementById('confirm-booking').checked;

    if (!confirmBooking) {
        alert('Please confirm your booking before proceeding.');
        return;
    }

    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const mobile = document.getElementById('mobile').value;
    const address = document.getElementById('address').value;
    const serviceDate = document.getElementById('service-date').value; // Get service date
    const serviceTime = document.getElementById('service-time').value; // Get service time
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    // Format customer details into a message
    let message = `Please confirm your details before submission:\n\n`;
    message += `First Name: ${firstName}\n`;
    message += `Last Name: ${lastName}\n`;
    message += `Mobile: ${mobile}\n`;
    message += `Address: ${address}\n`;
    message += `Service Date: ${serviceDate}\n`; // Include service date
    message += `Service Time: ${serviceTime}\n`; // Include service time
    message += `Payment Method: ${paymentMethod}\n`;
    message += `\nIs this information correct?`;

    // Display confirmation message
    const confirmationMessageDiv = document.getElementById('confirmationMessage');
    confirmationMessageDiv.innerText = message;
    confirmationMessageDiv.style.display = 'block';

    // Create a confirmation button
    const confirmButton = document.createElement('button');
    confirmButton.innerText = 'Yes, Confirm Booking';
    confirmationMessageDiv.appendChild(confirmButton);
    
    // Add event listener to the confirm button
    confirmButton.addEventListener('click', function() {
        alert('Your booking has been confirmed successfully!');

        // Show success message
        document.getElementById('success-message').style.display = 'block';
        
        // Show order confirmation message
        document.getElementById('order-confirmation').style.display = 'block';

        // Reset the form
        document.getElementById('customer-form').reset();
        confirmationMessageDiv.style.display = 'none'; // Hide confirmation message
        confirmationMessageDiv.innerHTML = ''; // Clear the message
    });
});
