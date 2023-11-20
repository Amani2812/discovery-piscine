traveler.isImmune = (traveler.alreadyHadTheVirus && traveler.recovered) || traveler.isVaccinated;
console.log(traveler.isImmune);