const express = require("express")
const route = express.Router()
const accountRoutes = require("./accountRoutes")
const branchRoutes = require("./branchRoutes")

// route.get("/accounts", accountControllers.getAllDataAccounts)
// route.get("/:id", accountControllers.getDataById)
route.use("/account", accountRoutes)
route.use("/branch", branchRoutes)

route.get("/branch", (req, res) => {
    res.send("Data Cabang")
})



route.all("/*splat", (req, res) => {
    res.status(404).json({
        status: 404,
        message: "Not Found"
    })
})

module.exports = route // ini file yang akan dipakai diluar maka WAJIB di EXPORT