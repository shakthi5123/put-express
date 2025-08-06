// //Basic post request setup the key thing is that it 
// import express from "express";

// const app = express();
// const port = 3000;

// // Middleware to parse JSON bodies
// app.use(express.json());

// // POST route
// app.post("/greet", (req, res) => {
//     const { name }  = req.body;
//     res.send(`Hello, ${name}! Welcome to our API.`);

// })

// // Start server
// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// })


// Challenge: Create a Simple Login Route

// import express from "express";
// const app = express();
// const port = 3000;

// app.use(express.json());

// app.post("/login", (req, res) => {
//     const { username, password }  = req.body;
//     if (username === "shakthi" && password === "123456") {
//         res.status(200).send("Login successful!")
//     }else{
//         res.status(401).send("Invalid username or password");
//     }
// })


// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// })


// feedback route challenge

// import express from "express";
// const app = express();
// const port = 3000;

// app.use(express.json());

// app.post("/feedback", (req, res) => {
//     const { name, feedback } = req.body;
//     if ( name === "shakthi " && feedback === "This course is awesome!"){
//         res.status(200).send("Thanks, Shakthi! We appreciate your feedback: This course is awesome!")
//     }else{
//         res.status(400).send("Thank you for your feedback, but it seems we don't have a record of your name or feedback.");
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// })

// book route challenge

// import express from "express";
// const app = express();
// const port = 3000;;

// app.use(express.json());

// app.post("/book", (req, res) => {
//     const { title, author, year } = req.body;
//     if ( title && author && year ) {
//         res.status(201).send(`Book "${title}" by ${author} published in ${year} has been added successfully!`);
//     }else{
//         res.status(400).send("Please provide complete book information.");
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// } )


// import express from "express";
// const port = 3000
// const app = express();

// app.use(express.json());

// app.post("/books", (req, res) => {
//     const { books } = req.body

//     if (!Array.isArray(books)){
//         return res.status(400).json({ error: "Books must be an array." });
//     }

//     const titles = books.map(book => book.title)
//     const total = books.length;

//     res.json({
//         message: ` ${total} books received.`,
//         titles: titles,
//     })
// })


// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// })

import express from "express";
const port = 3000;
const app = express();  

app.use(express.json());

app.post("/greet/:name", (req, res) => {
    const {name} = req.params;
    const {age} = req.body; 
    res.send(`Hello, ${name}! You are ${age} years old. Welcome to our API.`);
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});