/*
|--------------------------------------------------------------------------
| Applications aur Web Servers ka Basic Concept
|--------------------------------------------------------------------------

--> Hamare laptop me jitni bhi normal applications hoti hain (jaise Game, MS Word, VS Code, etc.), unhe pehle start karna padta hai.

--> Jab hum application par double click karte hain, tab Operating System us application ka process start karta hai.

--> Jab tak application start nahi hoti, tab tak woh CPU aur Memory use karke actively run nahi kar rahi hoti.

--> Example: Agar hame koi game khelna hai, to hum uske icon par double click karenge.

--> Operating System game ko memory me load karega aur uska process start karega.

--> Uske baad agar game online hai, to woh apne server se data exchange karega.

|--------------------------------------------------------------------------
| Web Server Hamesha ON Kyu Rehta Hai?
|--------------------------------------------------------------------------
--> Websites bhi software hi hoti hain, lekin unka server pehle se hi run kar raha hota hai.

--> Isliye jab koi user request bhejta hai, to server turant us request ko process kar sakta hai.

--> User ko server ko manually start karne ki zarurat nahi padti.

--> Server ka main kaam hota hai: incoming requests ko receive karna aur unka response dena.

--> Conceptually server hamesha requests ka wait karta rehta hai.

--> Server kisi specific Port Number (jaise 80 ya 443) par listen karta hai.

--> Jab koi request aati hai, to server usse handle karta hai aur response bhej deta hai.

--> Isliye hum keh sakte hain: "Server ek continuously running software hai jo requests ke liye listen karta rehta hai."

|--------------------------------------------------------------------------
| Node.js aur Web Servers
|--------------------------------------------------------------------------
--> Node.js me HTTP, HTTPS aur HTTP2 modules ka use karke web server banaya ja sakta hai.

--> HTTP - Basic web communication ke liye.

--> HTTPS - HTTP ka secure version. Data encryption provide karta hai (SSL/TLS).

--> HTTP2 - Performance improvements deta hai. Multiple requests ko efficiently handle kar sakta hai.

--> Project ki requirements ke hisab se inme se kisi bhi technology ka use kiya ja sakta hai.
*/


// HTTP module ko use karne ke liye sabse pehle usse import (require) karna padta hai.
const http = require("node:http");

// ---> Ab hum Node.js ka built-in HTTP module use karke server banayenge.
// ---> Ye server banane ka kaafi low-level (raw) tarika hai. Real-world projects me developers aksar Express.js, Fastify, NestJS jaise frameworks ka use karte hain, kyunki ye routing, middleware, error handling aur bahut si cheezon ko easy bana dete hain.
// Lekin server ke fundamentals samajhne ke liye built-in HTTP module se server banana is very useful.
// ---> Express.js bhi internally Node.js ke HTTP module ke upar hi kaam karta hai.


// Creating a Server
const server = http.createServer((req, res) => {

    // GET /menu
    if(req.method === "GET" && req.url ==="/menu"){

        // Response ke headers set kar rahe hain
        res.writeHead(200, {'Content-Type': 'application/json'});
        // ye hamne headers likh liye par abhi bheje nahi hai 

        // Response bhejkar request-response cycle khatam kar do
        res.end(JSON.stringify({items:["thali", "chammach", "glass", "vatki"]}));
    }

    // Ab maanlo ki POST request aagyi to
    // POST /order
    else if(req.method === "POST" && req.url === "/order"){
        
        // POST request me client kuch data bhej sakta hai.
        // Us data ko collect karne ke liye ek empty string banate hain.
        let data = '';
        
        // Data chunks me aata hai.
        req.on('data', chunk => data += chunk);

        // Jab poora data aa jaye tab 'end' event trigger hota hai.
        req.on('end', ()=>{
            const order = JSON.parse(data);
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({
                status: 'order received',
                khana: order
            }))
        })
    }

    // Agar koi unknown route hit ho jaye
    else{
        res.writeHead(404, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
            message: 'Route Not Found'
        }));
    }
});

// Server ko kisi port par listen karwana padega
server.listen(3000, () => {
    console.log("NodeJs Server running on port 3000");
});

// ------------------------------------------------------------------------------------------------------
// http.createServer() ek HTTP server create karta hai.

// Isme jo callback function pass karte hain, woh har incoming request ke liye execute hota hai.

// req (Request Object)
// --------------------
// Client ne kya bheja hai uski information req me hoti hai.
//
// req.method  -> GET, POST, PUT, DELETE, etc.
// req.url     -> Kis route par request aayi hai.

// res (Response Object)
// ---------------------
// Client ko kya response bhejna hai uske liye res use hota hai.
//
// res.writeHead() -> Status code aur headers set karta hai.
// res.end()       -> Final response bhejta hai aur request-response cycle khatam karta hai.

// Route Kya Hota Hai?
// -------------------
// URL ka path part route kehlata hai.
//
// Example:
//
// https://abc.com/menu
//                 ↑
//              Route
//
// https://abc.com/order
//                 ↑
//              Route
//
// Different routes par different logic chal sakta hai.

// GET /menu
// ----------
// Agar request GET method ki hai aur route /menu hai, to menu ki list JSON format me response kar dete hain.

// POST /order
// -----------
// POST request aam taur par server ko data bhejne ke liye use hoti hai.
//
// Jab Client order(data) bhejega, to Pehle us data ko receive karna padega.

// req.on("data")
// --------------
// Request body ek hi baar me nahi aati. Data chhote-chhote chunks me aa sakta hai.
// Is event me har chunk ko collect karte rehte hain.

// req.on("end")
// -------------
// Jab poora data receive ho jata hai, tab 'end' event fire hota hai.
// Ab collected data ko use kar sakte hain.

// JSON.parse(data)
// ----------------
// Client se aaya JSON string data ko JavaScript object me convert karta hai.

// res.end()
// ----------
// Final response client ko bhejta hai.
// Response bhejne ke baad connection ka request-response cycle complete ho jata hai.

// 404 Route
// ----------
// Agar request kisi unknown route par aaye, to 404 Not Found response bhej dete hain.

// server.listen()
// ----------------
// Server ko kisi port par continuously listen karne ke liye use hota hai.
// Yahan server port 3000 par requests ka wait karega.

// Important
// ----------
// Ye Node.js HTTP module ka raw (low-level) approach hai.

// Real-world projects me Express.js jaise frameworks use kiye jaate hain, kyunki routing, middleware, validation aur error handling bahut aasaan ho jaati hai.

// Lekin Express ko samajhne se pehle ye samajhna zaruri hai ki actual me HTTP request aur response ka flow kaise kaam karta hai.

// --------------------------------------------------------------------------------------------------
// Jab hum JavaScript me http.createServer() likhte hain, tab actual networking ka kaam sirf JavaScript nahi kar rahi hoti.

// Node.js ke andar C++ code bhi hota hai jo Operating System se baat karta hai.

// Node.js me LibUV naam ki library use hoti hai jo asynchronous I/O operations handle karti hai.
// Jaise:
// - Network requests
// - File system operations
// - Timers
// - Event Loop

// JavaScript aur C++ code ke beech communication karwane ke liye Node.js C++ Bindings ka use karta hai.
// Simple flow kuch aisa hota hai:
//
// JavaScript Code
//        ↓
// C++ Bindings
//        ↓
//      LibUV
//        ↓
// Operating System
//
// Aur jab koi request aati hai to data isi path se wapas JavaScript tak pahunchta hai.

// Isliye jab hum req aur res objects use karte hain, to unke peeche JavaScript, C++ Bindings, LibUV aur Operating System sab milkar kaam kar rahe hote hain.
