//function makeVeryDisco(verydisco) {
   // const length = Math.ceil(word.length / 2);
   // const firstHalf = word.slice(0, length);
    //const secondHalf = word.slice(length);
    //return secondHalf + firstHalf;
  //}  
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