function toJadenCase(sentence) {
    return sentence
      .split(' ')
      .map(word => word.charAt().toUpperCase() + word.slice(1))
      .join(' ');
  }