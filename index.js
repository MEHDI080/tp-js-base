// Minimal TP JS Base — version concise

// Ex1: Variables et réassignation
var x = 5; let y = 10; const z = 15;
try { x = 50; } catch {}
try { y = 100; } catch {}
try { /* @ts-ignore */ z = 150; } catch (e) { console.log("const error:", e.message); }

// Ex2: Portée (scope)
function testScope() {
	if (true) { var a = "A"; let b = "B"; }
	console.log(a);
	try { console.log(b); } catch (e) { console.log("b error"); }
}
testScope();

// Ex3: Fonctions classiques vs fléchées
function sayHello(name) { return `Bonjour ${name}`; }
const sayHelloArrow = (name) => `Bonjour ${name}`;
console.log(sayHello("Alice"));
console.log(sayHelloArrow("Bob"));

// Modules ES6
import message, { PI, carre } from "./mathUtils.js";
message();
console.log(PI, carre(5));

// Ex4: this classique vs fléché
const person = {
	name: "Sara",
	sayHello() { console.log("Bonjour " + this.name); },
	sayHelloArrow: () => console.log("Bonjour " + ((this && this.name) || "undefined")),
};
person.sayHello();
person.sayHelloArrow();

// Ex5: Tableaux
const fruits = ["pomme", "banane", "orange"]; fruits.push("kiwi"); fruits.pop(); console.log(fruits);

// Ex6: map, filter, reduce
const nums = [1,2,3,4,5];
console.log(nums.map(n=>n*2));
console.log(nums.filter(n=>n%2===0));
console.log(nums.reduce((s,n)=>s+n,0));

// Ex7: find, some, every
console.log(nums.find(n=>n>3));
console.log(nums.some(n=>n<0));
console.log(nums.every(n=>n>0));

// Ex8: Déstructuration
const userObj = { id:1, name:"Ali", city:"Rabat" };
const { name: userName, city } = userObj; console.log(`${userName} - ${city}`);
const { name: fullName, ...rest } = userObj; console.log(fullName, rest);

// Ex9: Promise
new Promise(r=>setTimeout(()=>r("OK"),1000)).then(v=>console.log(v));

// Ex10: async/await
async function getUsers(){
	try { const r = await fetch("https://jsonplaceholder.typicode.com/users"); const d = await r.json(); console.log(d.length); }
	catch(e){ console.log("fetch error"); }
}
getUsers();

// Ex11: Template literals
const name = "Nadia"; const hour = new Date().getHours(); console.log(`Bonjour ${name}, il est ${hour}h`);

// Ex12: Spread / Rest
const arr1=[1,2]; const arr2=[...arr1,3,4]; console.log(arr2);
function sumNumbers(...numbers){ return numbers.reduce((a,b)=>a+b,0); }
console.log(sumNumbers(1,2,3,4));

// Ex13: Optional chaining, Nullish coalescing
const settings={ theme:null }; console.log(settings.theme ?? "light");
const user2={ profile:{ email:"x@y.com" } }; console.log(user2.profile?.email, user2.address?.city);

// Gestion des produits
const produits=[
	{ nom:"Lait", prix:10, expireLe:"2025-12-01" },
	{ nom:"Yaourt", prix:5, expireLe:"2024-01-01" },
	{ nom:"Jus", prix:8, expireLe:"2026-02-15" },
];
const today=new Date();
const valides=produits.filter(p=>new Date(p.expireLe)>today);
const total=valides.reduce((s,p)=>s+p.prix,0);
console.log(valides, total);
