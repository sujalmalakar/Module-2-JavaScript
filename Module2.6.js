function rollDice() {
   return Math.floor(Math.random() * 6) + 1;
}
let result = 0;
let html = "<ul>";
while (result !== 6) {
   result = rollDice();
   html += "<li>" + result + "</li>";
}
html += "</ul>";
document.body.innerHTML = html;