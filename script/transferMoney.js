document.getElementById('transfer-money-btn').addEventListener('click', function() {
    console.log('Transfer money functionality coming!');

    const recipientNumber = getValueFromInput('transfer-number');
    const transferAmount = getValueFromInput('transfer-amount');
    const transferPin = getValueFromInput('transfer-pin');
    const currentBalance = getBalance();

    const amountNum = Number(transferAmount);
    if (recipientNumber.length !== 11 || isNaN(recipientNumber)) {
        alert('Please enter a valid 11 digit recipient number');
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
    if (transferPin !== '1234') {
        alert('Invalid pin');
        return;
    }
    else {
        const newBalance = currentBalance - amountNum;
        setBalance(newBalance);
        alert('Transfer successful! New balance: ' + newBalance);
    }
});