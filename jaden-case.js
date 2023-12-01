function toJadenCase(sentence) {
    return sentence
      .split(' ')
      .map(word => word.charAt(0).toUpperCase(1) + word.slice(1))
      .join(' ');
  }