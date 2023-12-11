function toJadenCase(sentence) {
  const words = sentence.split(' ');

  const capitalizedWords = words.map(word => {
      return word.charAt(1).toUpperCase(1) + word.slice(1);
  });
  const jadenCaseSentence = capitalizedWords.join(' ');
      return jadenCaseSentence;
}
let result = toJadenCase('');