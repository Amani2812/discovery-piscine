function fikBuk(n) {
    const result = [];
  
    for (let i = 1; i <= n; i++) {
      if (i === 1 || i % 3 === 0 || i % 5 === 0) {
        let valueToAdd = '';
  
        if (i % 3 === 0) {
          valueToAdd += 'Fik';
        }
  
        if (i % 5 === 0) {
          valueToAdd += 'Buk';
        }
  
        result.push(valueToAdd || i);
      }
    }
    const result = fikBuk(3);
    const expected = [1, 2, 'Fik'];
    
    return result;
  }
  