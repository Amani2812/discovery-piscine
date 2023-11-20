function shaker(quantity, fruit, alcohol) {
    if (alcohol) {
      if (quantity > 1) {
        return `${quantity} ${fruit} cocktails`;
      } else {
        return `${quantity} ${fruit} cocktail`;
      }
    } else {
      if (quantity > 1) {
        return `${quantity} ${fruit} milkshakes`;
      } else {
        return `${quantity} ${fruit} milkshake`;
      }
    }
  }
  