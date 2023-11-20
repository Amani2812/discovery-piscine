const pedroIndex = athletes.indexOf('Pedro');

  if (pedroIndex >= 0 && pedroIndex < 3) {
    if (pedroIndex === 0) {
      console.log('🥇');
    } else if (pedroIndex === 1) {
      console.log('🥈');
    } else {
      console.log('🥉');
    }
  } else if (pedroIndex >= 3) {
    console.log(`😞 Pedro is at position ${pedroIndex + 1}`);
  } else {
    console.log('😞 Pedro is not in the ranking');
  }