// ---> JavaScript aur Node.js ko log aksar alag cheeze samajhte hain, lekin Node.js koi nayi programming language nahi hai. Node.js mein bhi JavaScript hi likhi jaati hai.

// ---> Asal mein JavaScript ko shuru mein browser ke liye banaya gaya tha. Browser ke andar JavaScript ko chalane ke liye browser bahut saari extra facilities provide karta hai, jaise:                 console.log(), setTimeout(), setInterval(), DOM APIs (document, window),                             Event listeners (addEventListener())

// Ye sab JavaScript language ka hissa nahi hain. Ye browser dwara provide ki gayi APIs hain.

// Phir developers ne socha ki JavaScript ko browser ke bahar bhi chalaya ja sakta hai. 
// Lekin browser ke bahar to console.log(), setTimeout(), setInterval(), etc. cheeze nahi milegi, kyunki wo to Browser provide karta tha JS ko, to JavaScript ko run karne ke liye ek runtime environment chahiye tha jo JavaScript engine ke saath kuch useful APIs bhi provide kare.

// Isi idea se Node.js bana.

// Node.js ke andar Google ka V8 JavaScript Engine use hota hai, jo JavaScript code ko execute karta hai. Lekin sirf V8 engine se kaam nahi chalta. 
// Pehle to Browser network aur operaring system ke saath interact karta tha. Par ab to JS ko ham Browser ke bahar chala rahe hai to, 
// Server aur operating system se interact karne ke liye Node.js bahut saare additional modules aur APIs provide karta hai, jaise:
// File System (fs)
// Path handling (path)
// Operating System information (os)
// Network APIs (http, https)
// Timers (setTimeout, setInterval)

// Yahi wajah hai ki hum Node.js mein files read/write kar sakte hain, servers bana sakte hain aur operating system ke resources access kar sakte hain.

// In modules ko use karne ke liye hum unhe import ya require karte hain:
const fs = require("node:fs");     // File System module
const path = require("node:path"); // Path utilities
const os = require("node:os");     // Operating System utilities

// Dhyan rahe ki require() se hum Node.js ke built-in modules load kar rahe hain. Ye modules Node.js ke saath pehle se aate hain, inhe alag se install karne ki zarurat nahi hoti.

// Ek simple tareeke se samjho:
// JavaScript ek language hai.
// V8 ek engine hai jo JavaScript ko execute karta hai.
// Node.js ek runtime environment hai jo V8 ke saath bahut saari extra APIs aur modules provide karta hai taaki JavaScript browser ke bahar bhi kaam kar sake.

// Isliye keh sakte hain: JavaScript + V8 Engine + Node.js APIs = Node.js Runtime Environment.

console.log("NodeJs:", process.versions.node);
console.log("V8:", process.versions.v8);
console.log("libuv:", process.versions.uv);
console.log("=============================");
console.log("platform:", process.platform);
console.log("CPU:", os.cpus().length);