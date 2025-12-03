let dogs = [];
for (let i = 0; i < 6; i++) {
    let dog = prompt("Enter dog name:");
    dogs.push(dog);
    }
dogs.sort();
dogs.reverse();
let list = "<ul>";
for (let i = 0; i < dogs.length; i++) {
    list += "<li>" + dogs[i] + "</li>";
    }
list += "</ul>";
document.body.innerHTML = list;
