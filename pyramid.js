function pyramid(char, height) {
    return Array.from({ length: height }, (_, i) => ' '.repeat((height - i - 1)*char.length
  ) + char.repeat(2 * i + 1)).join('\n');
  }
const result = pyramid('{}');
console.log(result);
