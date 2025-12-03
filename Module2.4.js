let nums = [];
let n = Number(prompt("Enter a number (0 stops):"));
while (n !== 0) {
   nums.push(n);
   n = Number(prompt("Enter a number (0 stops):"));
 }
nums.sort(function(a, b) {
 return b - a;
});
console.log(nums);