const express = require("express")
const app = express();
const routes = require("./routes")
const path = require("path")
const { errorHandler } = require("./middlewares")

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))


app.use("/assets", express.static(path.join(__dirname, "../public")))

app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true }));

app.use(routes)
app.use(errorHandler)


module.exports = app


