function shaker(quantity, fruit, alcohol) {
    let cocktail;
    if (alcohol) {
        cocktail = `Shaking ${quantity} units of ${fruit} with alcohol to make a ${fruit} cocktail.`;
    } else {
        cocktail = `Shaking ${quantity} units of ${fruit} without alcohol to make a non-alcoholic ${fruit} cocktail.`;
    }
    return cocktail;
}
