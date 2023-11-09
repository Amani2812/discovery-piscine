function range(start, end) {
    if (typeof start !== 'number' || typeof end !== 'number') {
      throw new Error('Both arguments must be numbers.');
    }
  
    if (start >= end) {
      throw new Error('The start value must be less than the end value.');
    }
  
    const result = [];
    for (let i = start; i < end; i++) {
      result.push(i);
    }
    return result;
  }