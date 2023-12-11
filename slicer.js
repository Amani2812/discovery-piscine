function slice(input, start, end) {

  const arr = Array.from(input);

  const len = arr.length;

  start = start || 0;
  end = end || len;
  
  if (start < 0) {
    start = len + start;
  }
  
  if (end < 0) {
    end = len + end;
  }

  const sliced = [];
  for (let i = start; i < end && i < len; i++) {
    sliced.push(arr[i]);
  }
  
  return typeof input === 'string' ? sliced.join('') : sliced;
}