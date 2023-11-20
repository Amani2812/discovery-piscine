traveler = {
    alreadyHadTheVirus: true, 
    recovered: false, 
    isVaccinated: false
};
traveler.isImmune = (traveler.alreadyHadTheVirus && traveler.recovered) || traveler.isVaccinated;
