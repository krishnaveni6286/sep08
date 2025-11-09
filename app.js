// // const express = require('express');
// // const app = express(); // server creation just like http.createServer(), but with more features

// // app.get('/', (req, res) => {
// //     console.log('Home page requested');
// //     res.send('Home page');
// // });

// // app.get('/about', (req, res) => {
// //     console.log('About page requested');
// //     res.send('About page');
// // });


// // // FIXED: use '/*' or /.*/ instead of '*'
// // app.all(/(.*)/, (req, res) => {
// //     console.log('404 page requested');
// //     res.status(404).send('404 page , "resource not found"');
// // });

// // app.listen(5000, () => {
// //     console.log('Server is running on http://localhost:3000');
// // });


// const express = require("express");
// const app = express();
// const path = require("path");
// const products = require(".//products.js")
// app.use(express.static("public")) // to serve static files like css , js , images all files present in public folder

// // app.get("/", (req,res)=>{
// //     res.sendFile(path.join(__dirname, "index.html"))

// // })
// console.log("products" +products)
// app.get("/", (req,res)=>{
// res.json([{
//     name : "John Doe",
//     age : 30,
//     city : "New York"   
// },
// {
//     name : "Jane Smith",
//     age : 39,
//     city : "Los Angeles"   
// }])
// })


// app.get("/products", (req,res)=>{

//     const newProducts = products.map((product)=>{
//         const {id, name, price} = product;
//         return {id, name, price};
//     })

//     res.json(newProducts)
// })

// // app.get("/products/1", (req,res)=>{
// //     const singleProduct = products.find((product)=> product.id === 1)   
// //     if(!singleProduct){
// //         return res.status(404).send("Product does not exist")
// //     }       
// //     return res.json(singleProduct)
// // })        

// app.get("/products/:id", (req,res)=>{
//     const {id} = req.params
//     const singleProduct = products.find((product)=> product.id === Number(id))   
//     if(!singleProduct){
//         return res.status(404).send("Product does not exist")
//     }       
//     return res.json(singleProduct)
// })        

// app.get("/products/:id/reviews/:reviewId", (req,res)=>{
//     console.log(req.params)
//     res.send("Hello world")
// })

// // app.get("/api/v1/query", (req,res)=>{  // in url query replace it with any condition like api/vi/products?search=a&limit=2
// //    console.log(req.query)
// //    res.send("Hello world")
// // })

// app.get("/api/v1/query", (req,res)=>{  
//     const {search, limit} = req.query
//     let sortedProducts = [...products]  
//     if(search){
//         sortedProducts = sortedProducts.filter((product)=>{
//             return product.name.startsWith(search)
//         })
//     }   
//     if(limit){
//         sortedProducts = sortedProducts.slice(0, Number(limit))
//     }   
//     if(sortedProducts.length < 1){
//         // res.status(200).send("no products matched your search")
//         return res.status(200).json({success : true, data : []})
//     }
//     res.status(200).json(sortedProducts)
// //    res.send("Hello world")
// })
// app.all(/(.*)/, (req,res)=>{  
//     res.status(404).send("404 , resource not found")
// })

// app.listen(5000, ()=>{
//     console.log("servecr is listening at port 5000")    
// })


//middleware SS

// const express = require("express");
// const app = express();

// const logger = (req, res, next) => {
//      const method = req.method;
//     const url = req.url;
//     const time = new Date().getFullYear();
//     console.log(`Request Method: ${method}, Request URL: ${url}, Time: ${time}`);
//     next(); //to pass it to the next middleware or route handler because middleware function should always end with next() or res.send() or res.json()
//     //if next is not called , the request will be left hanging in simple terms it will not proceed to the next middleware or route handler
// }

// app.get("/", logger,(req, res) => {
// //    await logger();  
//     res.send("Home Page");
// });

// app.get("/about", logger, (req, res) => {
//     res.send("About Page");
// }); 

// app.listen(5000, () => {
//     console.log("Server is running on http://localhost:5000");
// });