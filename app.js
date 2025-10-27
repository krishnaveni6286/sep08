

// const a = require("./util")
// const {b,c} = require("./names")

// a("naveen")
// a(b)
// a(c)
// a("kumar")


// require("./dataone")
// const data = require("./data")
// console.log(data.datarray)
// console.log(data.datobjone)
// console.log(data)
// console.log(data.datarray?.length)
// console.log(data.datobjone?.name)

// const http = require("http")
// const server = http.createServer((req, res) => {
//     if (req.url === "/") {
//         res.end("welcome to our home page")
//         return;
//     }
//     if (req.url === "/about") {
//         res.end("welcome to our about page")
//         return;
//     }

//     res.end(`<h1>oops error</h1>     <a href="/">go back</a>`)
// })
// server.listen(5000)

// console.log("server is listening on port 5000")

// console.log("firsyt line of app.js")
// setTimeout(() => {
//     console.log("second line of app.js")
// }, 0);
// console.log("third line of app.js")

// console.log("firsyt line of app.js")
// setInterval(() => {
//     console.log("second line of app.js")
// }, 1000);
// console.log("third line of app.js")


// const http = require("http");

// const server = http.createServer((req, res) => {
//     if (req.url === "/") {
//         res.end("welcome to our home page");
//         return;
//     }

//     if (req.url === "/about") {
//         // Simulate heavy computation
//         for (let i = 0; i < 1000; i++) {
//             for (let j = 0; j < 1000; j++) {
//                 console.log(`${i} ${j}`);
//             }
//         }
//         res.end("welcome to our about page");
//         return;
//     }

//     console.log("request event");
//     res.end("hello world");
// });

// server.listen(5000, () => {
//     console.log("server listening on port 5000....");
// });
// If you only visit /, no problem — it’s fast.

// If someone is hammering /about, it blocks the entire server temporarily.

// worker.js is NOT just another module — it’s a completely separate Node thread.

// server.js and worker.js talk through messages (not function calls).


// fs.readFile("text.txt", "utf8", (err, data) => {
//     if (err) {       
//         console.log(err);
//         return;
//     }   
//     else {
//         console.log(data);
//     }   
// });



// const getText = (path) => {
//     return new Promise((resolve, reject) => {
//         readFile(path, "utf8", (err, data) => {
//             if (err) {              
//                 reject(err);
//                 return;
//             }
//             else {
//                 resolve(data);
//             }
//         });
//     }
//     );
// };


// const start = async () => {
//     try {
//         const first = await getText("text.txt");
//         const second = await getText("text2.txt");
//         console.log(first, second);
//     }
//     catch {
//         console.log(err);
//     }


// }
// start();
// getText("text.txt")
//     .then((result) => console.log(result))
//     .catch((err) => console.log(err));



// const {readFile, writeFile} = require("fs");
// const untils = require("util");
// const readFilePromise = untils.promisify(readFile);
// const writeText = untils.promisify(writeFile);



// const start = async () => {
//     try {
//         const first = await readFilePromise("text.txt", "utf8");
//         const second = await readFilePromise("text2.txt", "utf8");
//         await writeText("result.txt", `here is the result : ${first}, ${second}`);
//         console.log(first, second);
//     }
//     catch {
//         console.log(err);
//     }


// }
// start();





// const {readFile, writeFile} = require("fs").promises;
// // const untils = require("util");
// // const readFilePromise = untils.promisify(readFile);
// // const writeText = untils.promisify(writeFile);



// const start = async () => {
//     try {
//         const first = await readFile("text.txt", "utf8");
//         const second = await readFile("text2.txt", "utf8");
//         await writeFile("result.txt", `here is the result of one and two : ${first}, ${second}`);
//         console.log(first, second);
//     }
//     catch {
//         console.log(err);
//     }


// }
// start();

// events module and event emitter


//EXAMPLE of event emitter

// const http = require("http");

// // Using Event Emitter API

// class : http.Server 

// Event :"request"
// const server = http.createServer();

// //emaits request event
// server.on("request", (req, res) => {
//     console.log("request event");
//     res.end("hello world");
// });

// server.listen(5000)

// const EventEmitter = require("events");

// const customEmitter = new EventEmitter();
// customEmitter.on("response", (name, id) => {
//     console.log(`data received user ${name} with id: ${id}`);
// });

// customEmitter.on("response", (name, id) => {
//     console.log(`data received album ${name} with id: ${id}`);
// });

// customEmitter.emit("response", "naveen", 34);



// STREAMS


const {createReadStream} = require("fs");
// const {writeFileSync} = require("fs");

// for (let i = 0; i < 10000; i++) {
//     writeFileSync("./bigfile.txt", `hello world ${i}\n`, {flag: "a"});
// }

const stream = createReadStream("./bigfile.txt", {highWaterMark: 90000, encoding: "utf8"});
stream.on("data", (result) => {
    console.log(result);
});

stream.on("error", (err) => {
    console.log(err);
}
);