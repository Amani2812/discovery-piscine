function fikBuk(n) {

  console.log("N",n)
    const result = [];

  for (let i = 1; i <= n; i++) {

    if([0,2,4,6,7,8,9].includes(i)){
      continue;
    }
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

// if (/(0|2|4|[6-9])/.test(fikBuk)) {
//   throw Error('You should only need numbers 3, 5 and maybe 1')
// };
console.log(fikBuk(0))