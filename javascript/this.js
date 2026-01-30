/*************************************************
 * 2️⃣3️⃣ THIS KEYWORD (🔥 COMPLETE CONCEPT 🔥)
 *************************************************/

/*
👉 What is `this`?
`this` refers to the object that is calling the function.
Its value depends on HOW the function is called.
*/

/************** 1️⃣ this in Global Scope **************/

console.log(this); 
// In browser → window
// In Node.js → {}

/************** 2️⃣ this inside a Function **************/

function showThis() {
  console.log(this);
}
showThis();
// non-strict: window
// strict mode: undefined

/************** 3️⃣ this inside an Object **************/

const person = {
  name: "Shivam",
  greet: function () {
    console.log("Hello", this.name);
  }
};

person.greet(); // this → person object

/************** 4️⃣ this inside Arrow Function **************/

const arrowPerson = {
  name: "Shivam",
  greet: () => {
    console.log(this.name);
  }
};

arrowPerson.greet();
// ❌ undefined
// Arrow functions do NOT have their own `this`

/************** 5️⃣ this inside Nested Functions **************/

const userObj = {
  name: "Shivam",
  normalFunc() {
    function inner() {
      console.log(this.name);
    }
    inner();
  },
  arrowFunc() {
    const inner = () => {
      console.log(this.name);
    };
    inner();
  }
};

userObj.normalFunc(); // ❌ undefined
userObj.arrowFunc();  // ✅ Shivam

/************** 6️⃣ this with call(), apply(), bind() **************/

function introduce(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

const user1 = { name: "Shivam" };

introduce.call(user1, "Pune", "India");
introduce.apply(user1, ["Mumbai", "India"]);

const boundFn = introduce.bind(user1, "Delhi", "India");
boundFn();

/************** 7️⃣ this inside Constructor Function **************/

function Student(name, age) {
  this.name = name;
  this.age = age;
}

const s1 = new Student("Aman", 22);
console.log(s1.name, s1.age);

/************** 8️⃣ this inside Class **************/

class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(this.name, "makes a sound");
  }
}

const dog = new Animal("Bruno");
dog.speak();

/************** 9️⃣ this inside Event Listeners **************/

// Browser only
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn");

  if (!btn) return;

  btn.addEventListener("click", function () {
    console.log(this); // button element
  });

  btn.addEventListener("click", () => {
    console.log(this); // window
  });
});

/************** 🔟 this + Strict Mode **************/

"use strict";
function strictFunc() {
  console.log(this);
}
strictFunc(); // undefined

/*************************************************
 * ✅ SUMMARY (MENTAL MODEL)
 *************************************************
 * Normal function → depends on caller
 * Object method → object itself
 * Arrow function → inherits parent this
 * call/apply/bind → manually set this
 * Constructor/Class → newly created object
 *************************************************/
