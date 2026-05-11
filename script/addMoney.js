

document.getElementById('add-money-btn').addEventListener('click', function() {
    console.log('Add money functionality coming!');
    const bankAccount = getValueFromInput('add-money-bank');

    if(bankAccount=='Choose your option') {
        alert('Please select a bank account');
        return;
    }
    const accountNumber = getValueFromInput('add-money-number');
    if (accountNumber.length !== 11 || isNaN(accountNumber)) {
        alert('Please enter a valid 11 digit account number');
        return;
    }
    const amount = getValueFromInput('add-money-amount');
    const currentBalance = getBalance();
    const newBalance = currentBalance + Number(amount);

    const pin = getValueFromInput('add-money-pin');
    if (pin !== '1234') {
        alert('Invalid pin');
        return;
    }
    else {  
        setBalance(newBalance);
    alert('Money added successfully! From ' + bankAccount + ' New balance: ' + newBalance + " at " + new Date());
    const historyContainer = document.getElementById('history-container');
    const newHistory = document.createElement('div');
    newHistory.innerHTML =`<div class="transaction p-5 bg-base-100">
    <p>Added Money: +${amount}</p>
    <p>From: ${bankAccount}</p>
    <p>New Balance: ${newBalance}</p>
    <p>Date: ${new Date()}</p>
    </div>`;

    historyContainer.append(newHistory);
    
    }

    
});