/*
let container =
    document.getElementById("container");

let paragraph =
    document.createElement("p");

paragraph.textContent =
    "Hello from JS";

container.appendChild(paragraph);


let p1=
    document.createElement("p");

p1.textContent=
    "Hello";

container.appendChild(p1);

let p2=
    document.createElement("p");

p2.textContent=
    "welcome to JS";

container.appendChild(p2);
*/

let friends = ["Alice", "Bob", "Charlie"];

let container =
    document.getElementById("container");

for (let i = 0; i < friends.length; i++) {
    let paragraph =
        document.createElement("p");

    paragraph.textContent =
        friends[i];

    container.appendChild(paragraph);
}