document.getElementById('cashout-btn').addEventListener('click', function() {
    
    console.log('Cashout functionality coming!');

    const cashoutNumber = getValueFromInput('cashout-number');
    const cashoutAmount = getValueFromInput('cashout-amount');
    const cashoutPin = getValueFromInput('cashout-pin');
    
    const currentBalance = getBalance();

   
    const amountNum = Number(cashoutAmount);

    
    if (cashoutNumber.length !== 11 || isNaN(cashoutNumber)) {
        alert('Please enter a valid 11 digit contact number');
        return;
    }

    if (amountNum <= 0 || isNaN(amountNum)) {
        alert('Please enter a valid amount');
        return;
    }

    if (currentBalance < amountNum) {
        alert('Insufficient balance');
        return;
    }

    if (cashoutPin !== '1234') {
        alert('Invalid pin');
        return;
    }

    // 5. Success Logic
    const newBalance = currentBalance - amountNum;
    setBalance(newBalance);
    alert('Cashout successful! New balance: ' + newBalance);
});
   
    





    // console.log('Cashout functionality coming!');
    // const cashoutNumberInput = document.getElementById('cashout-number');
    // const cashoutAmountInput = document.getElementById('cashout-amount');
    // const cashoutPinInput = document.getElementById('cashout-pin');
    // const balanceElement = document.getElementById('balance');
    // const cashoutNumber = cashoutNumberInput.value;
    // const cashoutAmount = cashoutAmountInput.value;
    // const cashoutPin = cashoutPinInput.value;
    // const balance = balanceElement.innerText;

    // const newBalance = Number(balance) - Number(cashoutAmount);

    // if (cashoutNumber.length !== 11 || isNaN(cashoutNumber)) {
    //     alert('Please enter a valid 11 digit contact number for cashout');
    //     return;
    // }
    
    // if(newBalance < 0) {
    //     alert('Insufficient balance for this cashout');
    //     return;
    // }
    // console.log('newBalance:', newBalance);

    // if(cashoutPin !== '1234') {
    //     alert('Invalid pin for cashout');
    //     return;
    // }
    // else{
    //     // Simulate cashout process
    //     console.log('Attempting cashout with number:', cashoutNumber, 'amount:', cashoutAmount, 'and pin:', cashoutPin);
    //     // Here you would typically send the cashout data to your server for processing
    //     alert('Cashout successful! New balance: ' + newBalance);
    //     balanceElement.innerText = newBalance;
        
    // }
