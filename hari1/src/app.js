const express = require("express")
const app = express()
const routes = require("./routes")
const path = require("path")
const { errorHandler } = require("./middlewares")
// panggil apollonya dkk ges
const { ApolloServer } = require("@apollo/server")
const { expressMiddleware } = require("@as-integrations/express5")
const { typeDefs, resolvers } = require("./graphql/accountSchema")

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

app.use("/assets", express.static(path.join(__dirname, "../public")))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// buat objek baru
const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
})

// tautkan route dan error handler ke function
const attachGraphQL = async () => {
  await apolloServer.start()
  app.use("/graphql", express.json(), expressMiddleware(apolloServer))
  app.use(routes)
  app.use(errorHandler)
}

// panggil function
const ready = attachGraphQL()

module.exports = { app, ready }