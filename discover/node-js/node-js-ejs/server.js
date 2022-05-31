const express = require("express");

const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    const Items = [
        {
            title: "D",
            message: "Demais"
        },
        
        {
            title: "E",
            message: "EJS!"
        },

        {
            title: "M",
            message: "Muito bom!"
        },

        {
            title: "A",
            message: "Amor"
        },

        {
            title: "S",
            message: "Sincero"
        }
    ];

    const subtitle = "É uma linguagem de modelagem JavaScript em HTML!";

    res.render("pages/index", { qualities: Items, subtitle: subtitle });
});

app.get("/about", (req, res) => {
    res.render("pages/about");
});

app.listen(3000, () => console.log("Running at port 3000..."));