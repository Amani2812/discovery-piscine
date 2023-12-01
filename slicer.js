//function slice(input, start, end)
//Array.slice(start,end)
function slice(input, start, end) {
    if (Array.isArray(input) || typeof input === 'string') {
      const length = input.length;
      const startIndex = start >= 0 
      start : Math.max(length + start, 0);
      const endIndex = end 
    Math.min(end, length);
  
      return input.slice(startIndex, endIndex);
    } else {
      return "";
    }
  }