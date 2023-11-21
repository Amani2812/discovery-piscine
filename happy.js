const happy = q => /happy[ ?.]*$/i.test(q);

console.log(happy('Are you happy ?'));    
console.log(happy('Happy ?'));             
console.log(happy('Are you happy!'));      
console.log(happy('Are you sad ?'));       
console.log(happy('How are you doing?'));  
console.log(happy('Very happy.'));         
console.log(happy('Not happy.'));          