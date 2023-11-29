const args = process.argv.slice(2);

function makeVeryDisco(word) {
    const length = Math.ceil(word.length / 2);
    const firstHalf = word.slice(0, length);
    const secondHalf = word.slice(length);
    return secondHalf + firstHalf;
}

function processArguments(arguments) {
    if (arguments.length === 0) {
        console.log("very disco");
        return;
    }
    const discoWords = arguments.map((word) => makeVeryDisco(word.toLowerCase()));
    console.log(discoWords.join(' '));
}