function toJadenCase(sentence) {
    return sentence
      .split(' ')
      .map(word => word.charAt().toUpperCase() + word.slice(3))
      .join(' ');
  }