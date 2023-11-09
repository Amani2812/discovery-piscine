function shaker(quantity, fruit, alcohol) {
    if (alcohol) {
        console.log(`Shaking ${quantity} units of ${fruit} with alcohol.`);
    } else {
        console.log(`Shaking ${quantity} units of ${fruit} without alcohol.`);
    }
}