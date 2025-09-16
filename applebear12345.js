// Task 1: Create the Order System
// Multi-dimensional array called orders with two rows: drinks and pastries
let orders = [
  ["Latte", "Tea", "Espresso"],  // Drinks
  ["Croissant", "Muffin", "Bagel"]  // Pastries
];

// Task 2: Log the number of drinks and number of pastries using .length

console.log("Number of drinks:", orders[0].length);  // Drinks row
console.log("Number of pastries:", orders[1].length);  // Pastries row

// output
Number of drinks: 3
Number of pastries: 3

// Task 3: Access Orders Using Bracket Notation
// Example: Log the first drink and last pastry
console.log("First drink:", orders[0][0]);  // Latte
console.log("Last pastry:", orders[1][2]);  // Bagel

// Another combination of orders
console.log("Second drink:", orders[0][1]);  // Tea
console.log("First pastry:", orders[1][0]);  // Croissant

// Another combination
console.log("Third drink:", orders[0][2]);  // Espresso
console.log("Second pastry:", orders[1][1]);  // Muffin

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 1;  // Variable for selecting the drink (Tea)
let pastryIndex = 2;  // Variable for selecting the pastry (Bagel)

console.log("Selected drink:", orders[0][drinkIndex]);  // Tea
console.log("Selected pastry:", orders[1][pastryIndex]);  // Bagel

// Task 5: Write a loop that logs all the items in the drink category
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink", i + 1 + ":", orders[0][i]);
}

// output
Drink 1: Latte
Drink 2: Tea
Drink 3: Espresso

// Task 6: Add a New Order & Track Length
// Add new order to the drinks category
orders[0].push("Flat White");

// Log the updated number of drinks
console.log("Updated number of drinks:", orders[0].length);

// Dynamically access and log the new drink using variables
let newDrinkIndex = 3;  // The new drink added at index 3 (Flat White)
console.log("New drink ordered:", orders[0][newDrinkIndex]);  // Flat White

// output
Updated number of drinks: 4
New drink ordered: Flat White
