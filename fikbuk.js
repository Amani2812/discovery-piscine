function fikBuk(n) {
    const result = Array.from(n);
  
    for (let i = 1; i <= n; i++) {
      let valueToAdd = '';
  
      if (i % 3 === 0) {
        valueToAdd += 'Fik';
      }
  
      if (i % 5 === 0) {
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
  
