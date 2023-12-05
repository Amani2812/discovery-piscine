function triangle (char, height) {
    return Array.from({ length: height }, (_,i) => char.repeat(i+1)).join('\n');
}
