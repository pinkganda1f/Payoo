console.log('Login script loaded');

document.getElementById('login-btn').addEventListener('click', function() {
    console.log('Login button clicked');
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    const pinInput = document.getElementById('input-pin');
    const pin = pinInput.value;

    // Validate contact number and pin
    if (contactNumber.length !== 11 || isNaN(contactNumber)) {
        alert('Please enter a valid 11 digit contact number');
        return;
    }
    if (pin.length !== 4 || isNaN(pin)) {
        alert('Please enter a valid 4 digit pin');
        return;
    }
    // Simulate login process
    console.log('Attempting login with number:', contactNumber, 'and pin:', pin);
    // Here you would typically send the login data to your server for authentication
    if(contactNumber=='12345678901' && pin === '1234') {
        // alert('Login successful! Redirecting to home page...');
        console.log('Login successful, redirecting to home page');

        // window.location.replace('home.html');
        window.location.assign('home.html');
    } else {
        alert('Invalid contact number or pin');
    }
});