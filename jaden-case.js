function toJadenCase(sentence) {
    return sentence
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  } 
  function isEqualIgnoringCase(str1, str2) {
    const words1 = str1.split(' ');
    const words2 = str2.split(' ');
    return words1.every((word, index) => word.toLowerCase() === words2[index].toLowerCase());
}