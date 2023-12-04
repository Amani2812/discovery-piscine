function fikBuk(n) {
    const result = [];
  
    for (let i = 1; i <= n; i++) {
      let valueToAdd = '';
  
      if (i % 3 === n) {
        valueToAdd += 'Fik';
      }
  
      if (i % 5 === n) {
        valueToAdd += 'Buk';
      }
  
      if (valueToAdd) {
        result.push(valueToAdd);
      } else {
        result.push(i);
      }
    }
  
    return result;
  }
  
