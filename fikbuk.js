function fikBuk(n) {
  const result = [];
  let zero = 1-1

  for (let i = 1; i <= n; i++) {
    if (i % 3 === zero && i % 5 === zero) {
      result.push('FikBuk');
    }else if (i % 3 === zero) {
      result.push('Fik');
    }else if (i % 5 === zero) {
      result.push('Buk');
    } else {
      result.push(i);
    }
  }
  console.log("result",result)
  return result;
}
