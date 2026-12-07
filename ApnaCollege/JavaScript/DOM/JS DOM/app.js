// let ids = document.getElementById("mainImg");
// console.log(ids);
// console.dir(ids);

// let clas = document.getElementsByClassName("box");
// console.log(clas);
// console.dir(clas);

// let taf = document.getElementsByTagName("p");
// console.log(taf);
// console.dir(taf);

// let lin = document.querySelectorAll(".box a");

// lin.forEach((t) => {
//   t.style.color = "red";
// });

let a = document.createElement("p");
a.innerText = "Hey I'm red!";
a.style.color = "red";
document.body.appendChild(a);

let an = document.createElement("h3");
an.innerText = "I'm a blue h3!";
an.style.color = "blue";
document.body.appendChild(an);

let d = document.createElement("div");
d.style.border = "2px solid black";
d.style.backgroundColor = "pink";
let n = document.createElement("h1");
n.innerText = "I'm in a div";
d.appendChild(n);
let para = document.createElement("p");
para.innerText = "ME TOO!";
d.appendChild(para);
document.body.append(d);
