const express = require("express")
const route = express.Router()
const accountControllers = require("../controllers/accountControllers")

route.get("/accounts", accountControllers.getAllDataAccounts)
route.get("/:id", accountControllers.getDataById)

module.exports = route // ini file yang akan dipakai diluar maka WAJIB di EXPORT