let goods = [
    { name: 'arrows', price: 3 },
    { name: 'boots', price: 44 },
    { name: 'sword', price: 299.99 }
]
let purchasableGoods = [];
for (let i = 0; i < goods.length; i++) {
    if (goods[i].price <= playerBudget) {
      purchasableGoods.push(goods[i]);
    }
  }
  
