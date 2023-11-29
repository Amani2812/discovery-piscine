function makeVeryDisco(word) {
    const length = Math.ceil(word.length / 2);
    const firstHalf = word.slice(0, length);
    const secondHalf = word.slice(length);
    return secondHalf + firstHalf;
}
const discoWords = arguments.map((word) => {
    if (word === '') {
        return 'verydisco';
    }
    return makeVeryDisco(word.toLowerCase());
});