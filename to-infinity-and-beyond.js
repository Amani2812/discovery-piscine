candidate = {
    physicalAptitudes: 90,
    noFamily: false 
  };
  
  if (candidate.physicalAptitudes < 80) {
    console.log('earth');
  } else if (candidate.noFamily) {
    console.log('mars');
  } else {
    console.log('moon');
  }
  