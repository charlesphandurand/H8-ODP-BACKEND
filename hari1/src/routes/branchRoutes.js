const express = require("express")
const route = express.Router()



route.get("/:id", (req, res) => {
    console.log(req.params);
    
    res.send("ini yang id")
})

route.get("/location-branch", (req, res) => {
    res.send("akub terpanggil si branch")
})

module.exports = route