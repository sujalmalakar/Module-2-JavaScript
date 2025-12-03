let count = Number(prompt("How many participants?"))
let names = [];

for (let i = 0; i < count; i++) {
    let name = prompt("Enter name:");
    names.push(name);
}

names.sort();

let list = "<ol>";
for (let i = 0; i < names.length; i++) {
    list += "<li>" + names[i] + "</li>";
}

list += "<ol>";

document.body.innerHTML = list;