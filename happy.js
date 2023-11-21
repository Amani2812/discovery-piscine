const happy = q => (q.includes('happy') && q.includes('?')) || q.includes('sad') || q.includes('Are you happy ?');

console.log(happy('Are you happy ?'));     
console.log(happy('Happy ?'));             
console.log(happy('Are you happy!'));      
console.log(happy('Are you sad ?'));       
console.log(happy('How are you doing?')); 
console.log(happy('Not happy ?')); 