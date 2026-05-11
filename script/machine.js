console.log('Machine script loadeding');


// machine id ->input value
function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log('Value ', id, ':', value);
    return value;
}

// MACHINE->BALANCE
function getBalance() {
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log('Current balance:', Number(balance));
    return Number(balance);
}

// machine value -> set balance
function setBalance(newBalance) {
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = newBalance;
    console.log('Updated balance :', newBalance);
}


// machine id > hide all >show id
function showSection(id) {
    const addMoneySection = document.getElementById('add-money');
    const cashoutSection = document.getElementById('cashout');
    const transferMoneySection = document.getElementById('transfer-money');
    const getBonusSection = document.getElementById('get-bonus');
    const payBillSection = document.getElementById('pay-bill');

    addMoneySection.classList.add('hidden');
    cashoutSection.classList.add('hidden');
    transferMoneySection.classList.add('hidden');
    getBonusSection.classList.add('hidden');
    payBillSection.classList.add('hidden');

    const sectionToShow = document.getElementById(id);
    sectionToShow.classList.remove('hidden');
}