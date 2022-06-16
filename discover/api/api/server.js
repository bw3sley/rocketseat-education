const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    axios.get("https://api.github.com/users/bw3sley")
        .then(response => res.send(`<img src="${response.data.avatar_url}" alt="Github's user image"></img>`))
        .catch(error => console.log(error))
})

app.listen(3000, () => console.log("Running at port 3000..."));