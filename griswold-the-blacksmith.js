const purchaseableGoods = [];
if (playerCoins >= 3) {
    purchaseableGoods.push('arrows');
}
if (playerCoins >= 44) {
    purchaseableGoods.push('boots');
}
if (playerCoins >= 299.99) {
    purchaseableGoods.push('sword');
}