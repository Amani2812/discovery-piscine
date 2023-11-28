function slice(input, start, end) {
    if (typeof input === 'string') {
      return sliceString(input, start, end);
    } else if (Array.isArray(input)) {
      return sliceArray(input, start, end);
    } else {
      throw new Error('Invalid input. Only strings and arrays are supported.');
    }
  }
  function sliceString(str, start, end) {
    if (end === undefined) {
      end = str.length;
    }
    return str.substring(start, end);
  }
  function sliceArray(arr, start, end) {
    if (end === undefined) {
      end = arr.length;
    }
    return arr.slice(start, end);
  }

  