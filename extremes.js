function extreme(numbers) {
    if (numbers.length === 0) {
      return { largest: null, smallest: null };
    }
  
    let largest = numbers[0];
    let smallest = numbers[0];
  
    for (let i = 1; i < numbers.length; i++) {
      if (numbers[i] > largest) {
        largest = numbers[i];
      } else if (numbers[i] < smallest) {
        smallest = numbers[i];
      }
    }
  
    return { largest, smallest };
  }
  
  const numbersArray = [5, 2, 9, 1, 7];
  const result = extreme(numbersArray);
  console.log(result);
  