function slice(input, start, end) {
    if (typeof input == 'string') {
      return sliceString(input, start, end);
    } else if (Array.isArray(input)) {
      return sliceArray(input, start, end);
    } 
  }
  function sliceString(str, start, end) {
    if (end == undefined) {
      end = str.length;
    }
    let arr
  function sliceArray(arr, start, end) {
    if (end == undefined); } {
      end = arr.length;
    }
  }
