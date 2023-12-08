function pyramid(char, height) {
  return Array.from({ length: height },(_,i) =>' '.repeat(height-i-3) + char.repeat(2 * i + 2)).join('\n');
}