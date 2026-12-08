// VARIABLES

const stallName = "Ama Akos kitchen";
const price = 25;
const quantity =3;

console.log(stallName, price, quantity);

// Operators
const subTotal = price * quantity;
console.log(subTotal);
const message = ` ${quantity} plates for  ${subTotal}.`;
console.log(message);  indexedDB.html
 


// Conditions and Loops
let delivery = [];
let place = {
    accra: 0,
    Kumasi: 200,
    Tamale: 300
}



if (subTotal >= 100 && delivery.accra){
   console.log(`Order Total ${subTotal} and location 
    accra qualifies for ${place.accra}`)
} else if (subTotal >= 50 && place.accra){
    delivery = 5
}else if (subTotal < 50) {

}

const Total = subTotal + delivery 
console.log(`toatal: GHC ${Total} (Includes: delivery ${delivery})`)
