const express = require("express")
const route = express.Router()
const accountControllers = require("../controllers/accountControllers")
const { checkLengthValidation } = require("../middlewares/")





route.get("/", accountControllers.getAllDataAccounts)


route.get("/:id", accountControllers.getDataById)




route.post("/", checkLengthValidation, accountControllers.handlePostDataAccount)

module.exports = route