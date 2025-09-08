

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

const http = require("http")
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.end("welcome to our home page")
        return;
    }
    if (req.url === "/about") {
        res.end("welcome to our about page")
        return;
    }

    res.end(`<h1>oops error</h1>     <a href="/">go back</a>`)
})
server.listen(5000)