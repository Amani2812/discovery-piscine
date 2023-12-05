function fikBuk(n) {
  console.log("N",n)
    const result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push('FikBuk');
    }else if (i % 3 === 0) {
      result.push('Fik');
    }else if (i % 5 === 0) {
      result.push('Buk');
    } else {
      result.push(i);
    }
  }
  console.log("result",result)
  return result;
}
