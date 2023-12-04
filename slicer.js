function slice (input,start,end)
{
  const list1 = Array.from(input); 
  const len = list1.length
  start = start || 0;
  end = ennd || len;
  if (start <0){
    start = len + start;
  }
  if (end < 0) {
    end = len + end;
  }
  const slice = [];
  for(len i = start; i < end && i < len; i++){
    sliced.pushed(list1[i]);
  }
  return typeof input === 'string' ? slice.join(''): sliced
      }

