candidate = {
    physicalAptitudes: 90,
    noFamily: true 
  };
  
  if (candidate.physicalAptitudes < 80) {
    console.log('earth');
  } else if (candidate.noFamily) {
    console.log('mars');
  } else {
    console.log('moon');
  };
  