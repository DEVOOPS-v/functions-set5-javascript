// const flowers = ['daisy', 'tulips', 'rose', 'cherry blossom', 'sampaguita']; 
// //feature
// const flowersInfo = {
//     daisy: ['white', 'rounded'],
//     tulips: ['pink', 'rounded'],
//     rose: ['red', 'rounded'], 
//     cherry: ['pink', 'rounded'], 
//     sampaguita:['white', 'rounded']
// }

// for(let flower in flowersInfo) {

//     console.log(`Flowers: ${flower}`); 
//     console.log(`Unique features: \n`); 
    
//     for(let feature of flowerInfo[flower]) {
//         console.log(`- ${feature}`);
        
//     }
//     console.log('   ');
// }

// // for loop 
// for(let i = 0; i < flowers.length; i++) {
//     console.log(`List of flowers: \n ${flowers[i]}\n`);
//     // console.log(flowers[i]);
// }

// // for of 
// for(let flower of flowers) {
//     console.log(`List of flowers: \n ${flower}`);
// }

// // for in
// for(let i in flowers) {
//   console.log(`List of flowers: \n ${flowers[i]}`);
// }

// funtion that logs a message
function startTrip() {
    console.log('Trip Plannning Started');

}
startTrip();
// funtion that calculates the Miles
function calculateMiles(day1, day2) {
    const miles = day1 + day2; 
    console.log(`Total Miles: ${miles}`);
}
calculateMiles(500, 700);

// funtion for Book flight 
function bookFlight(distination='Unknown Destination', days) {
    console.log(`Booked flight to ${distination} for ${days} days`);    
}
bookFlight('Japan', 7);
bookFlight('Korea', 5);
bookFlight('China', 4); 

// function for hotel cost
function hotelCost(nights) {
    const cost = nights * 100;
    return cost;
}
hotelCost(5);
// function for budget exceeded 
function budgetExceeded(cost, budget) {
    if(cost > budget) {
        return true; 
    }
    return false;

}
budgetExceeded(1200, 1000);
budgetExceeded(800, 1500);

//funtction for multiply exprenses 
function multiplyExpenses(expense, days) {
    return expense * days;
}
// function for total trip cost
function tripTotal(expense, days) {
    const total = multiplyExpenses(expense, days); 
    // adds 10% service fee
    return total + (total * 0.1);
}
const total = tripTotal(200, 5);
console.log(`Total Trip Cost: ${total}`);

// funtion that print planner
const planner = 'Travel Planner';
function printPlanner() {
    console.log(planner);
    // local varaible 
    let travelType = 'Adeventure';
    console.log(travelType); // Adeventure
    //  the global variable can be inside and outside the function
    //while the local variable can only be inside the function
}
// console.log(travelType); // error: travelType is not defined outside printPlanner()

// function varaiable hoisting 

function hoisting() {
    console.log(a); // undefined due to hoisting
    var a = 10;
    console.log(a); // 10
}
hoisting();
// Explanation:
// In JavaScript, variable declarations using 'var' are hoisted to the top of their function scope.
// The variable 'a' is declared at the top, but its value is not assigned until the line 'a = 10;'.
// So, the first console.log(a) prints 'undefined' because 'a' exists but hasn't been assigned yet.
// After assignment, the second console.log(a) prints '10'.