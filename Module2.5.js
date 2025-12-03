let nums = [];
while (true) {
let n = Number(prompt("Enter a number:"));
if (nums.includes(n)) {
   console.log("Number already entered.");
     break;
   }
nums.push(n);
   }
nums.sort(function(a, b) {
 return a - b;
});
console.log(nums);