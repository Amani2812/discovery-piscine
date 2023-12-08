function pyramid (char, height){
  return Array.from({ length: height }, (_,i) => ' '.repeat(height + i) + char.repeat(2 * i)).join('\n');
}