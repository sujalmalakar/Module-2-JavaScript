function concat(arr) {
   let word = "";
   for (let i = 0; i < arr.length; i++) {
     word += arr[i];
   }
   return word;
}
let names = ["Johnny", "DeeDee", "Joey", "Marky"];
let result = concat(names);
document.body.innerHTML = result;