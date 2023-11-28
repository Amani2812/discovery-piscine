function slice(input, start, end) {
    if (typeof input === 'string') {
      return input.slice(start, end);
    } else if (Array.isArray(input)) {
      return input.slice(start, end);
    } else {
      return "Invalid input. Please provide a string or an array.";
    }
  }
  