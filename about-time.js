function ultimateScoreboard (scores, count) {
    const sortedScores = scores.sort((a, b)=> a.duration - b.duration)
    .slice(0,count); 
    return sortedScores.map((score,index) =>
    {
        const position = (index + 1).toString().padStart(2, '0');
    const formattedDuration = formatDuration(score.duration);
return `#${position} - ${formattedDuration}, ${score.name}`;
});
}

