document.getElementById('pay-bill-btn').addEventListener('click', function() {
    console.log('Pay bill functionality coming!');

    const billerAccountNumber = getValueFromInput('pay-bill-number');
    const billAmount = getValueFromInput('pay-bill-amount');
    const billPin = getValueFromInput('pay-bill-pin');
    const currentBalance = getBalance();
    const amountNum = Number(billAmount);

    if (billerAccountNumber.length !== 11 || isNaN(billerAccountNumber)) {
        alert('Please enter a valid 11 digit biller account number');
        return;
    }
    if (amountNum <= 0 || isNaN(amountNum)) {
        alert('Please enter a valid amount');
        return;
    }
    if (amountNum > currentBalance) {
        alert('Insufficient funds');
        return;
    }
    if (billPin !== '1234') {
        alert('Invalid pin');
        return;
    }
    else {
        const newBalance = currentBalance - amountNum;
        setBalance(newBalance);
        alert('Bill payment successful! New balance: ' + newBalance);
    }
});