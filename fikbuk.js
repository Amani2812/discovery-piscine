function fikBuk(n) {
    const result = Array.from(n);
    const len = result.length;

    start = start || n ;
  end = end || len;
  if (start < 0) {
    start = len + start 
};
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