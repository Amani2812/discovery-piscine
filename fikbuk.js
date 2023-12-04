function fikBuk(n) {
    const result = [];
  
    for (let i = 1; i <= n; i++) {
      let valueToAdd = '';
  
      if (i === 1) {
        result.push(i);
      } else {
        if (i % 3 === 0) {
          valueToAdd += 'Fik';
        }
    
        if (i % 5 === 0) {
          valueToAdd += 'Buk';
        }
    
        result.push(valueToAdd || i);
      }
    }
  
    return result;
  }
  