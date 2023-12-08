function toJadenCase(sentence) {
  const words = sentence.split(' ');

  const capitalizedWords = words.map(word => {
      return word.charAt(0).toUpperCase() + word.slice(1);
  });
  let result = toJadenCase('');
  const jadenCaseSentence = capitalizedWords.join(' ');

  return jadenCaseSentence;
}
