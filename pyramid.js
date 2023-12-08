function pyramid (char, height){
  return Array.from({ length: height }, (_,i) => char.repeat(3*i+1)).join('\n');
}