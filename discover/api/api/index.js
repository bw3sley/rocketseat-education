const express = require("express");

const app = express();

app.use(express.json());

let User = "Wesley"

app.get("/", (req, res) => {
    res.send(User);
})

app.post("/", (req, res) => {
    res.send(req.body);
})

// body params
app.put("/", (req, res) => {
    User = req.body.Type;

    res.send(User);
})

// route params
app.delete(":/id", (req, res) => {
    res.send(req.params.id);
})

// query params
app.get("/", (req, res) => {
    res.send(req.query);
})

app.listen(3000, () => console.log("Running at port 3000..."));