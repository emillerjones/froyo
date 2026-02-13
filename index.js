const flavorString = prompt(
  "Please enter flavors separated by commas.",
  "vanilla,vanilla,vanilla,strawberry,coffee,coffee,vanilla"
);

const flavorArray = flavorString.split(",");

let counter = 0;
const newObject = {};

while (counter < flavorArray.length){
  if (newObject[flavorArray[counter]]){
    newObject[flavorArray[counter]] ++;
  }
  else{
    newObject[flavorArray[counter]] = 1;
  }  
  counter++;
}

console.log(newObject)




// below is the recommended way but the above was my home creation.
// const flavorString = prompt(
//   "Please enter flavors separated by commas.",
//   "vanilla,vanilla,vanilla,strawberry,coffee,coffee,vanilla"
// );

// const flavorArray = flavorString.split(",");
// const counts = {};

// for (const flavor of flavorArray) {
//   if (counts[flavor]) {
//     counts[flavor]++;
//   } else {
//     counts[flavor] = 1;
//   }
// }

// console.log(counts);
