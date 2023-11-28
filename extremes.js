function extreme(numbers) {
  //extreme([Math.min,Math.max])

  let bigest = Math.max(...numbers);
  let smallest = Math.min(...numbers)

  return {bigest,smallest}
}

//let nums = [4, 6, 8, 3]

//let ans = extreme(nums)

//console.log(ans);