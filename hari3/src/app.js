const express = require("express")
const app = express()
const swaggerUi = require("swagger-ui-express")
const YAML = require("yaml")
const fs = require("fs")


const fileSwagger  = fs.readFileSync('./src/docs/openapi.yaml', 'utf8')

// console.log(fileSwagger, "===> INI HASILNYA")
const swaggerDoc = YAML.parse(fileSwagger)


app.use("/docs-api", swaggerUi.serve, swaggerUi.setup(swaggerDoc))

module.exports = app