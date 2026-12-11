const stallName = “Mama Akos Kitchen”
const price = 35
let qty = 2

qty = 3
console.log(The total price of ${stallName} is ${price * qty});

console.log(typeof price);

const subTotal = price * qty
const message = The total price of ${stallName} is ${subTotal}
console.log(message)

console.log(subTotal > 50 && qty < 5)
console.log(qty === “3")
console.log(qty == 3)

let delivery = 10
if (subTotal > 100) {
delivery = 0
console.log(The total price of ${stallName} is ${subTotal} and delivery is free)
} else if (subTotal <= 50) {
delivery = 10
console.log(The total price of ${stallName} is ${subTotal} and delivery is ${delivery})
}
const total = subTotal + delivery
console.log(The total price of ${stallName} is ${total})

for   (let i = 0; i < 5; i++) {
console.log(The value of i is ${i})
}
// function to calculate the total
const calculateTotal = (subTotal) => {
delivery = 10
if  (subTotal >= 100 ) delivery = 0
else if (subTotal >= 50) delivery = 5
return subTotal + delivery
}

const formatCedis =(amount)=>{
GHC ${amount.toFixed(2)}
}

console.log(calculateTotal(75));                 // 80
console.log(calculateTotal(25));                 // 35
console.log(formatCedis(calculateTotal(125)));   // GH₵125.00

// arrays

const menu = [
{id: 1, name: “Jollof”,price: 25},
{id: 2, name: “Waakye”,price: 20},
{id: 3, name: “Banku with Okro”,price: 30}
]

let order = []
console.log(menu[0].name)
menu[1].price = 22
console.log(menu.length)
order.push(menu[0])

console.log(order)

for (const dish of menu){
console.log(dish)
}

const names = menu.map((item)=> item.name)

const budget = menu.filter((item)=> item.price <=25)

const banku = menu.find((item)=> item.id === 3)

const orderSubtotal = order.reduce((sum, item) => sum + item.price, 0);

console.log(formatCedis(calculateTotal(orderSubtotal)));   // GH₵60.00

// destructuring: pull values out (renamed to avoid clashes)
const { name: dishName, price: dishPrice } = menu[0];
console.log(dishName, dishPrice);            // Jollof 25

// spread: build a new order instead of pushing into the old one
function addToOrder(item) {
order = [...order, item];
}
addToOrder(menu[1]);                         // adds Waakye

// default parameter
const welcome = (customer = “friend”) => Welcome, ${customer}!;

// optional chaining: a dish that doesn’t exist
console.log(menu.find((i) => i.id === 9)?.name);   // undefined

// destructuring: pull values out (renamed to avoid clashes)
const { name: dishName, price: dishPrice } = menu[0];
console.log(dishName, dishPrice);            // Jollof 25

// spread: build a new order instead of pushing into the old one
function addToOrder(item) {
order = [...order, item];
}
addToOrder(menu[1]);                         // adds Waakye

// default parameter
const welcome = (customer = “friend”) => Welcome, ${customer}!;

// optional chaining: a dish that doesn’t exist
console.log(menu.find((i) => i.id === 9)?.name);   // undefined

// stallName and formatCedis are defined above (slides 5, 8)
const title   = document.querySelector(“#stall-name”);
const menuEl  = document.querySelector(“#menu”);
const orderEl = document.querySelector(“#order”);
const totalEl = document.querySelector(“#total”);

title.textContent = stallName;
title.classList.add(“text-teal-700", “font-bold”);
totalEl.textContent = formatCedis(0);
