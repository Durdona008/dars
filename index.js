// //1-masala
// Array.prototype.last = function () {
//   return this[this.length - 1];
// };

// const arr = [1, 2, 3];
// console.log(arr.last());

// //2-masala
// String.prototype.reverse = function () {
//   return this.split("").reverse().join("");
// };

// console.log("hello".reverse()); 

//3-masala
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// Person.prototype.sayHello = function () {
//   return `Salom, mening ismim ${this.name}`;
// };

// const p1 = new Person("Ali", 20);
// console.log(p1.sayHello());

// // 5-masala

// Array.prototype.myConcat = function (arr) {
//   return [...this, ...arr];
// };

// const a = [1, 2];
// const b = [3, 4];

// console.log(a.myConcat(b)); 

// 6-masala

// Object.prototype.Keys = function () {
//   return Object.keys(this);
// };

// const obj = { a: 1, b: 2, c: 3 };
// console.log(obj.Keys()); 


// 8-masala
// String.prototype.capitalize = function () {
//   return this.charAt(0).toUpperCase() + this.slice(1);
// };

// console.log("javascript".capitalize()); 


// 9-masala
// Array.prototype.sum = function () {
//   return this.reduce((a, b) => a + b, 0);
// };

// console.log([1, 2, 3, 4].sum()); 

// 10-masala
Object.prototype.valuesCount = function () {
  return Object.values(this).length;
};

console.log({ x: 1, y: 2, z: 3 }.valuesCount());

