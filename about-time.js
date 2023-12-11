function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const formattedMinutes = 
    minutes.toString().padStart(2,'0');
    const formattedSeconds = 
    remainingSeconds.toString().padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
}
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

