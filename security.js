traveler = {
    alreadyHadTheVirus: (''), 
    recovered: (''), 
    isVaccinated: ('')
};
traveler.isImmune = (traveler.alreadyHadTheVirus && traveler.recovered) || traveler.isVaccinated;
