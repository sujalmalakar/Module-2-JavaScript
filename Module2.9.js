function even(arr) {
   let newArr = [];

   for (let i = 0; i < arr.length; i++) {
       if (arr[i] % 2 === 0) {
           newArr.push(arr[i]);
       }
   }
   return newArr;
}

let nums = [2, 7, 4];
let evens = even(nums);

console.log("Original:", nums);
console.log("Even numbers:", evens);
