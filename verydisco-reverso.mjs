import fs from 'fs';
function reverseVeryDisco(word) {
    const length = Math.ceil(word.length / 2);
    const firstHalf = word.slice(0, length);
    const secondHalf = word.slice(0, length);
    return secondHalf + firstHalf;
}

function reverseSentenceVeryDisco(sentence) {
    const words = sentence.split(' ');
    const reversedWords = words.map(reverseVeryDisco);
    return reversedWords.join(' ');
}
if (process.argv.length < 3) {
    console.error('Please provide the name of the file as an argument.');
} else {
    const fileName = process.argv[2];

    try {
        const content = fs.readFileSync(fileName, 'utf-8');
        const decipheredContent = reverseSentenceVeryDisco(content);
        
        console.log(decipheredContent);
    } catch (err) {
        console.error(`Error reading the file: ${err.message}`);
    }
}