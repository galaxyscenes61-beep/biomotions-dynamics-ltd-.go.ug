// app.js

// Character count for the message box
const messageBox = document.getElementById('message');
const charCount = document.getElementById('charCount');

messageBox.addEventListener('input', function () {
    const length = messageBox.value.length;
    charCount.textContent = `Characters: ${length}/320`;
});

// Function to handle sending SMS
document.getElementById('sendSms').addEventListener('click', function () {
    const receipts = document.getElementById('receipts').value;
    const message = messageBox.value;
    const gateway = document.getElementById('gateway').value;

    if (receipts.trim() === '' || message.trim() === '') {
        alert('Please fill in both the phone numbers and message.');
        return;
    }

    if (message.length > 320) {
        alert('Message exceeds 320 characters.');
        return;
    }

    // Split the receipts into an array of phone numbers
    const phoneNumbers = receipts.split(',').map(num => num.trim());

    // Count messages sent by network
    let airtelCount = 0;
    let mtnCount = 0;

    phoneNumbers.forEach(number => {
        if (number.startsWith('070') || number.startsWith('075')) {
            airtelCount++;
        } else if (number.startsWith('077') || number.startsWith('078')) {
            mtnCount++;
        }
    });

    alert('Sending SMS...');

    // Here, you would add code to actually send the SMS to the recipients based on the gateway.

    // After sending, send a report to 0708360172 (Airtel) and 0771687714 (MTN)
    sendReport(gateway, airtelCount, mtnCount);
});

// Function to send a report after sending messages
function sendReport(gateway, airtelCount, mtnCount) {
    let reportMessage = `Report: ${airtelCount} messages sent via Airtel, ${mtnCount} messages sent via MTN.`;

    if (gateway === 'airtel') {
        alert(`Sending report to 0708360172 (Airtel): ${reportMessage}`);
    } else if (gateway === 'mtn') {
        alert(`Sending report to 0771687714 (MTN): ${reportMessage}`);
    }

    // You can replace the alert with an actual SMS sending function
    // Example: send SMS report using an API or service
}
