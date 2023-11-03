let mainHouse = {
    door: 'blue' ,
    rooms: {
        bedrooms: 2,
        bathrooms: 1,
    },
};

let acidHouse = {mainHouse};
let deepHouse = {mainHouse};
console.log (mainHouse) // { door: 'red', rooms: 3}
console.log (acidHouse) // { door: 'red', rooms: 3}
