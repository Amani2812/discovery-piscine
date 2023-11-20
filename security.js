traveler = {
    alreadyHadTheVirus: false, 
    recovered: false, 
    isVaccinated: false
};
traveler.isImmune = (traveler.alreadyHadTheVirus && traveler.recovered) || traveler.isVaccinated;
