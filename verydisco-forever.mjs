import fs from 'fs';
function makeVeryDisco(word) {
    const length = Math.ceil(word.length / 2);
    const firstHalf = word.slice(0, length);
    const secondHalf = word.slice(length);
    return secondHalf + firstHalf;
}

function makeSentenceVeryDisco(sentence) {
    const words = sentence.split(' ');
    const discoWords = words.map(makeVeryDisco);
    return discoWords.join(' ');
}
if (process.argv.length < 3) {
    console.error('Please provide an argument.');
} else {
    const input = process.argv[2];
    const result = makeSentenceVeryDisco(input);

    fs.writeFileSync('verydisco-forever.txt', result, 'utf-8');
    console.log('Result written to verydisco-forever.txt');
}