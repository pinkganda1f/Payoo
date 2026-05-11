document.getElementById('get-bonus-btn').addEventListener('click', function() {
    console.log('Get bonus functionality coming!');
    const bonusCoupon = getValueFromInput('get-bonus-coupon');
    if (bonusCoupon !== 'PAYOO2026') {
        alert('Invalid coupon code');
        return;
    }
    else {
        const currentBalance = getBalance();
        const bonusAmount = 100;
        const newBalance = currentBalance + bonusAmount;
        setBalance(newBalance);
        alert('Bonus added successfully! New balance: ' + newBalance);
    }
});