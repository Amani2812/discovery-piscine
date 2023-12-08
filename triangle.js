function triangle (char, height) {
    return Array.from({ length: height }, (_,i) => char.repeat(i+1)).join('\n');
}
{
return Array.from({ length: height }, (_,i) => ' '.repeat(height-i-1) + char.repeat(2 * i + 1)).join('\n');
} 
