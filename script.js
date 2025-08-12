document.addEventListener('DOMContentLoaded', function() {
    const purchasePriceInput = document.getElementById('purchase-price');
    const discountInput = document.getElementById('listing-price'); // 重命名变量以反映新功能
    const calculateBtn = document.getElementById('calculate-btn');
    const steamPriceElement = document.getElementById('steam-price');
    const walletAmountElement = document.getElementById('wallet-amount');
    const profitElement = document.getElementById('profit');

    calculateBtn.addEventListener('click', function() {
        // 获取输入值
        const purchasePrice = parseFloat(purchasePriceInput.value);
        const discount = parseFloat(discountInput.value);

        // 验证输入
        if (isNaN(purchasePrice) || isNaN(discount) || purchasePrice < 0 || discount <= 0 || discount > 100) {
            alert('请输入有效的价格（非负数）和折扣（0-100%）');
            return;
        }

        // 计算Steam钱包到账金额和Steam市场售价
        // 挂刀折扣 = 购入价 / Steam钱包到账金额
        // 因此，Steam钱包到账金额 = 购入价 / (折扣/100)
        const walletAmount = purchasePrice / (discount / 100);
        const steamPrice = walletAmount * 1.15; // Steam售价 = Steam钱包到账金额 × 1.15

        // 计算利润
        const profit = walletAmount - purchasePrice;

        // 显示结果
        steamPriceElement.textContent = `¥${steamPrice.toFixed(2)}`;
        walletAmountElement.textContent = `¥${walletAmount.toFixed(3)}`; // 修改为三位小数
        profitElement.textContent = `¥${profit.toFixed(2)}`;

        // 根据利润正负显示不同颜色
        if (profit >= 0) {
            profitElement.style.color = '#2ecc71'; // 绿色
        } else {
            profitElement.style.color = '#e74c3c'; // 红色
        }
    });

    // 允许用户按Enter键计算
    purchasePriceInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            discountInput.focus();
        }
    });

    discountInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateBtn.click();
        }
    });
});