function shaker(quantity, fruit, alcohol) {
    if (alcohol) {
        return `${quantity} ${fruit} cocktails`;
    } else {
        return `${quantity} ${fruit} milkshake`;
    }
}