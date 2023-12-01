//function toJadenCase(sentence) 
function toJadenCase(sentence) {
    return sentence
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  } 
function isEqualIgnoringCase(str1, str2) {
    return str1.toLowerCase() === str2.toLowerCase();
  }