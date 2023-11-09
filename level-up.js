function shaker(quantity, fruit, alcohol) {
    if (alcohol) {
        return `${quantity} ${fruit}s cocktail`;
    } else {
        return `${quantity} ${fruit}s milkshake`;
    }
}
console.log (shaker)