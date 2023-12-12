import fs from 'fs';

function reverseVeryDisco(word) {
  const length = Math.floor(word.length / 2);
  const firstHalf = word.slice(0, length);
  const secondHalf = word.slice(length);
  return secondHalf + firstHalf;
}

if (process.argv.length < 3) {
  console.error('Please provide the file name as a command line argument.');
 process.exit(1);
}

const fileName = process.argv[2];

fs.readFile(fileName, 'utf8', (err, data) => {
  if (err) {
    console.error(`Error reading file: ${err.message}`);
    process.exit(1);
  }

  const reversedContent = makeSentenceReverseVeryDisco(data);
  console.log(reversedContent);
});


function makeSentenceReverseVeryDisco(sentence) {
  // const newWord = makeVeryDisco(content)
  // return newWord;
  const words = sentence.split(' ');
  const discoWords = words.map((word) => {
    const newWord = ReverseVeryDisco(word)
    return newWord
  });
  return discoWords.join(' ');
}
