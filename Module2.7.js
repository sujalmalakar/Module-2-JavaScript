function rollDice(sides) {
   return Math.floor(Math.random() * sides) + 1;
}
let sides = Number(prompt("How many sides?"));
let result = 0;
let html = "<ul>";
while (result !== sides) {
result = rollDice(sides);
html += "<li>" + result + "</li>";
}
html += "</ul>";
document.body.innerHTML = html;