const express = require("express")
const routes = express.Router()


const customerControllers = require("../controllers/cutomersControllers")



routes.get("/customers", customerControllers.getAllDataCustomers)


module.exports = routes