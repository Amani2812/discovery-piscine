function range(start, end) {
  const result = [];
  
  if (start < end) {
    for (let i = start; i < end; i++) {
      result.push(i);
    }
  } else if (start > end) {
    for (let i = start; i > end; i--) {
      result.push(i);
    }
  }
  
  return result;
}
console.log(range(0, 5)); 
console.log(range(10, 7)); 
console.log(range(2, -3)); 
console.log(range(-1, -3)); 
