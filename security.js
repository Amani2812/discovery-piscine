traveler = {
    alreadyHadTheVirus: true, 
    recovered: true, 
    isVaccinated: false
};
traveler.isImmune = (traveler.alreadyHadTheVirus && traveler.recovered) || traveler.isVaccinated;
