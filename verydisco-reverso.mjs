//import fs from 'fs';

//if (process.argv.length < 3) {
  //console.error('Please provide the file name as a command line argument.');
  //process.exit(1);
//}

//const fileName = process.argv[2];

//fs.readFile(fileName, 'utf8', (err, data) => {
  //if (err) {
    //console.error(`Error reading file: ${err.message}`);
    //process.exit(1);
  //}

  //const reversedContent = reverseVeryDisco(data);
  //console.log(reversedContent);
//});

//function reverseVeryDisco(content) {
  //return content.split('').reverse().join('');
//}
function makeVeryDisco(word) {
  const length = Math.ceil(word.length / 2);
  const firstHalf = word.slice(0, length);
  const secondHalf = word.slice(length);
  return firstHalf + secondHalf;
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
console.log(result);
}