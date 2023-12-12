import fs from 'fs';

function makeVeryDisco(word) {
  const length = Math.ceil(word.length / 2);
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

  const reversedContent = reverseVeryDisco(data);
  console.log(reversedContent);
});


function reverseVeryDisco(content) {
  const newWord = makeVeryDisco(content)
  return newWord.split('').reverse().join('');
}
