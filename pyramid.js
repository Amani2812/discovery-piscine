function pryramid (char, height) {
    return Array.from({ length: height }, (_,i) => char.repeat(2 * i + 1)).join('\n');
}
