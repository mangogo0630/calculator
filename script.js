// 設定運費快捷按鈕
function setShipping(value) {
    document.getElementById('shipping').value = value;
    // 如果結果已顯示，自動重新計算（但不滾動）
    if (document.getElementById('results').classList.contains('show')) {
        calculateOnly();
    }
}

// 設定服務費快捷按鈕
function setService(value) {
    document.getElementById('service').value = value;
    // 如果結果已顯示，自動重新計算（但不滾動）
    if (document.getElementById('results').classList.contains('show')) {
        calculateOnly();
    }
}

// 只計算，不滾動
function calculateOnly() {
    // 獲取輸入值
    const price = parseFloat(document.getElementById('price').value) || 0;
    const shipping = parseFloat(document.getElementById('shipping').value) || 0;
    const service = parseFloat(document.getElementById('service').value) || 0;
    
    // 固定代收費
    const collectionFee = 30;

    // 計算含稅價格 (價格 * 1.05 * 1.05)
    const taxedPrice = price * 1.05 * 1.05;

    // 計算稅額 (含稅價格 - 原價格)
    const taxAmount = taxedPrice - price;

    // 計算總計 (含稅價格 + 運費 + 服務費 + 代收費)
    const total = taxedPrice + shipping + service + collectionFee;

    // 顯示結果
    document.getElementById('displayPrice').textContent = `$${price.toFixed(2)}`;
    document.getElementById('taxedPrice').textContent = `$${taxedPrice.toFixed(2)}`;
    document.getElementById('taxAmount').textContent = `$${taxAmount.toFixed(2)}`;
    document.getElementById('displayShipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('displayService').textContent = `$${service.toFixed(2)}`;
    document.getElementById('displayCollection').textContent = `$${collectionFee.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;

    // 顯示結果區域
    document.getElementById('results').classList.add('show');
}

// 計算並滾動到結果
function calculate() {
    calculateOnly();
    
    // 只有主動按下計算按鈕才滾動
    setTimeout(() => {
        document.getElementById('results').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }, 100);
}

function clearAll() {
    // 清除輸入框
    document.getElementById('price').value = '';
    document.getElementById('shipping').value = '';
    document.getElementById('service').value = '';
    
    // 隱藏結果區域
    document.getElementById('results').classList.remove('show');
    
    // 重置結果顯示
    document.getElementById('displayPrice').textContent = '$0.00';
    document.getElementById('taxedPrice').textContent = '$0.00';
    document.getElementById('taxAmount').textContent = '$0.00';
    document.getElementById('displayShipping').textContent = '$0.00';
    document.getElementById('displayService').textContent = '$0.00';
    document.getElementById('displayCollection').textContent = '$30.00';
    document.getElementById('total').textContent = '$0.00';
}

// 按 Enter 鍵也可以計算
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculate();
    }
});

// 輸入框變更時自動計算（但不滾動）
const inputs = document.querySelectorAll('input[type="number"]');
inputs.forEach(input => {
    input.addEventListener('input', function() {
        // 如果結果區域已經顯示，則自動更新計算（但不滾動）
        if (document.getElementById('results').classList.contains('show')) {
            calculateOnly();
        }
    });
});
