function pyramid(char, height) {
  return Array.from({ length: height },(_,i) =>' '.repeat(height-i-4) + char.repeat(2 * i + 1)).join('\n');
}