function scoreBoard (scores) {
    return scores
    .filter(score => score.duration < 720)
    .map(score => `${score.name}, ${score.duration} seconds`);
}