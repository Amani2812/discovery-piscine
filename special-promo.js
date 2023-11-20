let user = {
    age: 20,
    activeMembership: true 
};

if (user.age >= 18 && user.age <= 25 && user.activeMembership) {
    console.log('You can benefit from our special promotion.');
} else {
    console.log('Sorry, you do not meet the criteria for the promotion.');
}