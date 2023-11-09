function repeat(str, num) {
    if (typeof num !== 'number' || num < 0 || !Number.isInteger(num)) {
      throw new Error('The second argument must be a non-negative integer.');
    }
  
    let repeatedString = '';
    for (let i = 0; i < num; i++) {
      repeatedString += str;
    }
    return repeatedString;
  }