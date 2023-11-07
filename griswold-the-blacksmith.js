const purchasableGoods = [];
for (let i = 0; i < goods.length; i++) {
    if (goods[i].price <= playerBudget) {
      purchasableGoods.push(goods[i]);
    }
  }
  let goods
