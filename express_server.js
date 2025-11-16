const express = require("express");

const app = express();

app.use(express.json());

// Basic Router 
app.get('/', (req, res) => {
    res.send("No Hello World!");
})

// Server 
PORT = 3000;
app.listen(PORT, () => {
    console.log("Server Running");
})

app.get('/users', (req, res) => {
    res.send('GET Request : fetch all users')
})

