const express = require("express")
const routes = express.Router()


const customerControllers = require("../controllers/cutomersControllers")
const transferControllers = require("../controllers/transferControllers")


routes.get("/customers", customerControllers.getAllDataCustomers)
routes.post("/transfer", transferControllers.handleTransfer)


module.exports = routes