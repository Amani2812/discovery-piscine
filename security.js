traveler = {
    alreadyHadTheVirus: true, 
    recovered: false, 
    isVaccinated: true
};
traveler.isImmune = (traveler.alreadyHadTheVirus && traveler.recovered) || traveler.isVaccinated;
