function pyramid(char, height) {
    return Array.from({ length: height }, (_, i) => ' '.repeat(height - i - 1) + char.repeat(2 * i + 1)).join('\n');
  }

  const result = pyramid('*', 5);
  console.log(result);
